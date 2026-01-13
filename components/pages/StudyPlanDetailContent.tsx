"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Play, ArrowLeft, Check, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface Session {
  id: string;
  title: string;
  day: number;
  day_index: number;
  type: string;
  description?: string;
  status: "locked" | "available" | "completed" | "skipped";
}

interface StudyPlan {
  id: string;
  title: string;
  description: string;
  subject?: string;
  sessions: Session[];
}

export default function StudyPlanDetailContent({ planId }: { planId: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const response = await fetch(`/api/study-plans/${planId}?userId=${user.id}`);
        const result = await response.json();
        
        if (result.success && result.data) {
          setPlan(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch study plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [planId, user]);

  if (loading) {
    return (
      <div className="p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12 text-gray-500">Loading study plan...</div>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Plan not found</h1>
            <p className="text-gray-500 mb-4">The study plan you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push("/study-plan")}
              className="px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all"
            >
              Back to Study Plans
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getSessionTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      video: "Video",
      summary: "Summary",
      quiz: "Quiz",
      flashcards: "Flashcards",
    };
    return labels[type] || type;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="px-2.5 py-1 bg-green-50 text-green-600 text-xs font-medium rounded-full flex items-center gap-1">
            <Check className="w-3 h-3" />
            Completed
          </span>
        );
      case "skipped":
        return (
          <span className="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs font-medium rounded-full">
            Skipped
          </span>
        );
      case "locked":
        return (
          <span className="px-2.5 py-1 bg-gray-50 text-gray-400 text-xs font-medium rounded-full flex items-center gap-1">
            <Lock className="w-3 h-3" />
            Locked
          </span>
        );
      case "available":
      default:
        return (
          <span className="px-2.5 py-1 bg-primary-50 text-primary-500 text-xs font-medium rounded-full">
            Available
          </span>
        );
    }
  };

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <button
              onClick={() => router.push("/study-plan")}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Study Plans</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{plan.title}</h1>
            <p className="text-gray-500 text-sm">{plan.description}</p>
            {plan.subject && (
              <span className="inline-block mt-2 px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full">
                {plan.subject}
              </span>
            )}
          </div>
        </div>

        {/* Study Sessions */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Study Sessions</h2>
          <div className="space-y-3">
            {plan.sessions.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No sessions found for this plan.
              </div>
            ) : (
              plan.sessions.map((session) => {
                const isCompleted = session.status === "completed";
                const isLocked = session.status === "locked";
                
                return (
                  <div
                    key={session.id}
                    className={`rounded-xl card-shadow p-4 flex items-center justify-between hover:card-shadow-hover hover:scale-[1.01] transition-all duration-200 ${
                      isCompleted ? "border-l-4 border-green-500" : ""
                    } ${isLocked ? "opacity-60" : "cursor-pointer bg-white"}`}
                    onClick={() => {
                      if (!isLocked) {
                        router.push(`/study-plan/${planId}/session/${session.id}`);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center transition-transform hover:scale-110">
                        <BookOpen className="w-5 h-5 text-primary-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm text-gray-900 mb-0.5">{session.title}</h3>
                        <p className="text-xs text-gray-400 mb-0.5">
                          Day {session.day_index || session.day} • {getSessionTypeLabel(session.type)}
                        </p>
                        {session.description && (
                          <p className="text-xs text-gray-500 mt-1 line-clamp-1">{session.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(session.status)}
                      {!isLocked && !isCompleted && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/study-plan/${planId}/session/${session.id}`);
                          }}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-[0.95]"
                        >
                          <Play className="w-3.5 h-3.5" />
                          Start
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
