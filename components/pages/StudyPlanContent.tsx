"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, Clock, BookOpen, Plus, Calendar } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import EmptyState from "@/components/EmptyState";

export default function StudyPlanContent() {
  const router = useRouter();
  const [studyPlans, setStudyPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPlans: 0,
    dayStreak: 0,
    weeklyHours: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Get user session directly
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user) {
          setLoading(false);
          return;
        }
        
        // Use API route
        const response = await fetch(`/api/study-plans?userId=${session.user.id}`);
        const result = await response.json();
        
        if (result.success && result.data) {
          setStudyPlans(result.data);
          
          // Calculate stats
          const totalPlans = result.data.length;
          const activePlans = result.data.filter((p: any) => p.status === "active").length;
          const weeklyHours = result.data.reduce((sum: number, p: any) => sum + (p.weekly_hours || 0), 0);
          
          setStats({
            totalPlans,
            dayStreak: 0, // TODO: Calculate from session completions
            weeklyHours: Math.round(weeklyHours / 60), // Convert minutes to hours
          });
        }
      } catch (error) {
        console.error("Failed to fetch study plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Study Plan</h1>
            <p className="text-gray-500 text-sm">Manage your study schedule and track your progress</p>
          </div>
          <button 
            onClick={() => router.push("/study-plans/onboarding")}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-[0.95]"
          >
            <Plus className="w-4 h-4" />
            Create New Study Plan
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl card-shadow p-4 relative overflow-hidden hover:card-shadow-hover transition-shadow">
            <div className="absolute top-3 right-3 text-primary-600 opacity-60">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-medium text-gray-400 mb-1.5">Total Plans</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.totalPlans}</p>
          </div>
          <div className="bg-white rounded-xl card-shadow p-4 relative overflow-hidden hover:card-shadow-hover transition-shadow">
            <div className="absolute top-3 right-3 text-primary-600 opacity-60">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-medium text-gray-400 mb-1.5">Day Streak</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.dayStreak}</p>
            {stats.dayStreak > 0 && (
              <p className="text-xs text-gray-400">Keep it up! Study today to continue your streak</p>
            )}
          </div>
          <div className="bg-white rounded-xl card-shadow p-4 relative overflow-hidden hover:card-shadow-hover transition-shadow">
            <div className="absolute top-3 right-3 text-primary-600 opacity-60">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xs font-medium text-gray-400 mb-1.5">Study Time (Week)</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.weeklyHours}h</p>
          </div>
        </div>

        {/* Study Plans */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Study Plans</h2>
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading study plans...</div>
          ) : studyPlans.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No Study Plans Yet"
              description="Create your first study plan to start your learning journey. Our AI will help you build a personalized schedule."
              action={{
                label: "Create Study Plan",
                onClick: () => router.push("/study-plans/onboarding"),
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {studyPlans.map((plan) => {
                const createdDate = new Date(plan.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });
                
                // Calculate progress (placeholder - should be based on completed sessions)
                const progress = 0; // TODO: Calculate from session completions
                
                return (
                  <div
                    key={plan.id}
                    onClick={() => router.push(`/study-plan/${plan.id}`)}
                    className="bg-white rounded-xl card-shadow p-5 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200 cursor-pointer flex flex-col"
                  >
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-5 h-5 text-primary-500" />
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-base text-gray-900 mb-2">{plan.title}</h3>
                      <p className="text-xs text-gray-500 mb-4 line-clamp-2">{plan.description || "No description"}</p>
                      
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-medium text-gray-500">Progress</span>
                          <span className="text-xs font-medium text-gray-900">{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary-500 to-primary-400 h-2 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{createdDate}</span>
                        </div>
                        {plan.weekly_hours && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{Math.round(plan.weekly_hours / 60)}h/week</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
