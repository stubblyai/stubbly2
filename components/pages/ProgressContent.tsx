"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Brain, TrendingUp, Clock, FolderOpen } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getUserStudyPlans } from "@/app/actions/study-plans";
import EmptyState from "@/components/EmptyState";

export default function ProgressContent() {
  const router = useRouter();
  const { profile, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    completedPlans: 0,
    inProgressPlans: 0,
    flashcardsCreated: 0,
    avgQuizScore: 0,
    learningHours: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      if (authLoading) return;
      
      setLoading(true);
      try {
        const result = await getUserStudyPlans();
        if (result.success && result.data) {
          const plans = result.data;
          const completedPlans = plans.filter((p: any) => p.status === "completed").length;
          const inProgressPlans = plans.filter((p: any) => p.status === "active").length;
          
          // TODO: Calculate from actual session attempts and completions
          setStats({
            completedPlans,
            inProgressPlans,
            flashcardsCreated: 0,
            avgQuizScore: 0,
            learningHours: 0,
          });
        }
      } catch (error) {
        console.error("Failed to fetch progress data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [authLoading]);

  const hasData = stats.completedPlans > 0 || stats.inProgressPlans > 0;

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Progress</h1>
          <p className="text-gray-500 text-sm">Your learning overview and daily progress.</p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading progress data...</div>
        ) : !hasData ? (
          <EmptyState
            icon={TrendingUp}
            title="No Progress Data Yet"
            description={
              profile?.role === "instructor"
                ? "Start creating study plans and sessions to see your students' progress here."
                : "Complete your first study session to start tracking your progress. Your learning journey begins with a single step!"
            }
            action={{
              label: "Create Study Plan",
              onClick: () => router.push("/study-plans/onboarding"),
            }}
            secondaryAction={{
              label: "Browse Library",
              onClick: () => router.push("/library"),
            }}
          />
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-primary-500" />
                  </div>
                </div>
                <h3 className="text-xs font-medium text-gray-400 mb-1">Study Plans Completed</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stats.completedPlans}</p>
                {stats.inProgressPlans > 0 && (
                  <p className="text-xs text-green-600">{stats.inProgressPlans} in progress</p>
                )}
              </div>
              <div className="bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary-500" />
                  </div>
                </div>
                <h3 className="text-xs font-medium text-gray-400 mb-1">Flashcards Created</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stats.flashcardsCreated}</p>
                <p className="text-xs text-gray-500">Total flashcards</p>
              </div>
              <div className="bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary-500" />
                  </div>
                </div>
                <h3 className="text-xs font-medium text-gray-400 mb-1">Avg. Quiz Score</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {stats.avgQuizScore > 0 ? `${stats.avgQuizScore}%` : "—"}
                </p>
                <p className="text-xs text-gray-500">Average score</p>
              </div>
              <div className="bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary-500" />
                  </div>
                </div>
                <h3 className="text-xs font-medium text-gray-400 mb-1">Learning Hours</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {stats.learningHours > 0 ? `${stats.learningHours}h` : "0h"}
                </p>
                <p className="text-xs text-gray-500">This month</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl card-shadow p-4">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Quick Actions</h2>
              <div className="space-y-2">
                <button
                  onClick={() => router.push("/study-plans/onboarding")}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 bg-primary-50 text-primary-500 rounded-lg text-sm font-medium hover:bg-primary-100 hover:scale-[1.02] transition-all active:scale-[0.98]"
                >
                  <BookOpen className="w-4 h-4" />
                  Create New Study Plan
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 bg-primary-50 text-primary-500 rounded-lg text-sm font-medium hover:bg-primary-100 hover:scale-[1.02] transition-all active:scale-[0.98]"
                >
                  <FolderOpen className="w-4 h-4" />
                  Create New Project
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

