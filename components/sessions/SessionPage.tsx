"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { Session, SessionType } from "./types";
import VideoSession from "./VideoSession";
import SummarySession from "./SummarySession";
import QuizSession from "./QuizSession";
import FlashcardsSession from "./FlashcardsSession";
import { useAuth } from "@/contexts/AuthContext";

interface SessionPageProps {
  planId: string;
  sessionId: string;
}


// Helper functions for localStorage session completion management
const getCompletedSessionsKey = (planId: string) => `plan-${planId}-completed-sessions`;

const loadCompletedSessions = (planId: string): Set<string> => {
  if (typeof window === "undefined") return new Set();
  try {
    const stored = localStorage.getItem(getCompletedSessionsKey(planId));
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const saveCompletedSession = (planId: string, sessionId: string) => {
  if (typeof window === "undefined") return;
  try {
    const completed = loadCompletedSessions(planId);
    completed.add(sessionId);
    localStorage.setItem(getCompletedSessionsKey(planId), JSON.stringify(Array.from(completed)));
  } catch (error) {
    console.error("Failed to save completed session:", error);
  }
};

export default function SessionPage({ planId, sessionId }: SessionPageProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const fetchSession = async () => {
      if (!user) return;
      
      setLoading(true);
      
      try {
        // Fetch session from API
        const response = await fetch(`/api/sessions/${sessionId}?userId=${user.id}`);
        const result = await response.json();
        
        if (!result.success || !result.data) {
          setLoading(false);
          return;
        }

        const fetchedSession = result.data;
        setIsCompleted(fetchedSession.completed || fetchedSession.status === "completed");

        // Convert to Session type
        const sessionData: Session = {
          id: fetchedSession.id,
          planId: fetchedSession.plan_id,
          day: fetchedSession.day_index || fetchedSession.day,
          type: fetchedSession.type as SessionType,
          title: fetchedSession.title,
          description: fetchedSession.description || undefined,
          status: fetchedSession.status as "locked" | "available" | "completed",
          content: fetchedSession.content || {},
        };

        // Check if content needs to be generated
        const content = fetchedSession.content as any;
        const hasContent = content && 
          Object.keys(content).length > 0 &&
          (fetchedSession.type === "video" ? content.video :
           fetchedSession.type === "summary" ? content.summary :
           fetchedSession.type === "quiz" ? content.questions :
           fetchedSession.type === "flashcards" ? content.cards :
           null);

        if (!hasContent) {
          // Generate content on-demand using API route
          setGenerating(true);
          try {
            const contentResponse = await fetch(`/api/sessions/${sessionId}/content`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ userId: user.id }),
            });
            
            const contentResult = await contentResponse.json();
            
            if (contentResult.success && contentResult.data) {
              sessionData.content = contentResult.data;
            } else {
              console.error("Failed to generate content:", contentResult.error);
            }
          } catch (error) {
            console.error("Error generating content:", error);
          } finally {
            setGenerating(false);
          }
        }

        setSession(sessionData);
      } catch (error) {
        console.error("Failed to fetch session:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId, planId, user]);

  const handleComplete = async () => {
    if (!session || isCompleted || !user) return;

    try {
      // Use unlock API route with "complete" action
      const response = await fetch(`/api/sessions/${sessionId}/unlock`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, action: "complete" }),
      });

      const result = await response.json();
      
      if (result.success) {
        setIsCompleted(true);
        setSession({ ...session, status: "completed" });
      }
    } catch (error) {
      console.error("Failed to complete session:", error);
    }
  };

  const handleNext = () => {
    // Navigate to next incomplete session or back to plan
    // In production, this would fetch plan data and find next incomplete session
    // For now, navigate back to plan where user can see all sessions
    router.push(`/study-plan/${planId}`);
  };

  const renderSessionContent = () => {
    if (!session) return null;

    // Ensure content is loaded before rendering
    const content = session.content as any;
    const hasContent = content && 
      Object.keys(content).length > 0 &&
      (session.type === "video" ? content.video :
       session.type === "summary" ? content.summary :
       session.type === "quiz" ? (content.questions && content.questions.length > 0) :
       session.type === "flashcards" ? (content.cards && content.cards.length > 0) :
       false);

    if (!hasContent && !generating) {
      return (
        <div className="text-center py-12 text-gray-500">
          <p>No content available for this session.</p>
        </div>
      );
    }

    switch (session.type) {
      case "video":
        return <VideoSession session={session} onComplete={handleComplete} onNext={handleNext} />;
      case "summary":
        return <SummarySession session={session} onComplete={handleComplete} onNext={handleNext} />;
      case "quiz":
        if (!content.questions || content.questions.length === 0) {
          return (
            <div className="text-center py-12 text-gray-500">
              <p>Generating quiz questions...</p>
            </div>
          );
        }
        return <QuizSession session={session} onComplete={handleComplete} onNext={handleNext} />;
      case "flashcards":
        if (!content.cards || content.cards.length === 0) {
          return (
            <div className="text-center py-12 text-gray-500">
              <p>Generating flashcards...</p>
            </div>
          );
        }
        return <FlashcardsSession session={session} onComplete={handleComplete} onNext={handleNext} />;
      default:
        return <div>Unknown session type</div>;
    }
  };

  if (loading || generating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500 mb-2">
            {generating ? "Generating session content with AI..." : "Loading session..."}
          </div>
          {generating && (
            <div className="text-sm text-gray-400">This may take a few moments</div>
          )}
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Session not found</h1>
          <button
            onClick={() => router.push(`/study-plan/${planId}`)}
            className="text-primary-500 hover:text-primary-600"
          >
            Back to Study Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push(`/study-plan/${planId}`)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Plan</span>
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex items-center">
            <Image src="/stubbly-logo.png" alt="Stubbly.ai" width={100} height={24} className="h-6 w-auto" />
          </div>
        </div>
      </div>

      {/* Session Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full">
              Day {session.day}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full capitalize">
              {session.type}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{session.title}</h1>
          {session.description && <p className="text-gray-600">{session.description}</p>}
        </div>

        {renderSessionContent()}
      </div>
    </div>
  );
}
