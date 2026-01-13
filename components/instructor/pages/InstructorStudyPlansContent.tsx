"use client";

import { Calendar, CheckCircle2, Circle, Clock, Plus, Bell, User, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InstructorStudyPlansContent() {
  const router = useRouter();
  const [viewType, setViewType] = useState("cohort-plan");
  const [selectedCohort, setSelectedCohort] = useState("fall-2025-section-a");

  const studyPlans = [
    {
      date: "Monday, Dec 30",
      completed: 2,
      total: 2,
      tasks: [
        {
          id: 1,
          name: "Read: Introduction to Algorithms (Ch 1)",
          type: "learn",
          duration: 25,
          completed: true,
        },
        {
          id: 2,
          name: "Quiz: Algorithm Basics",
          type: "practice",
          duration: 15,
          completed: true,
        },
      ],
    },
    {
      date: "Tuesday, Dec 31",
      completed: 0,
      total: 2,
      tasks: [
        {
          id: 3,
          name: "Watch: Big O Notation Explained",
          type: "learn",
          duration: 20,
          completed: false,
        },
        {
          id: 4,
          name: "Practice: Complexity Analysis",
          type: "practice",
          duration: 30,
          completed: false,
        },
      ],
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "learn":
        return "bg-blue-100 text-blue-700";
      case "practice":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Study Plans</h1>
            <p className="text-gray-500 text-sm">Manage learning schedules for students and cohorts</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push("/instructor/study-plans/onboarding")}
              className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md hover:scale-105 transition-all active:scale-[0.95] flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Study Plan
            </button>
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl card-shadow p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-400 mb-1.5">View Type</label>
              <select
                value={viewType}
                onChange={(e) => setViewType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                <option value="student-plan">Student Plan</option>
                <option value="cohort-plan">Cohort Plan</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Select Cohort</label>
              <select
                value={selectedCohort}
                onChange={(e) => setSelectedCohort(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                <option value="fall-2025-section-a">Fall 2025 - Section A</option>
                <option value="advanced-algorithms">Advanced Algorithms</option>
              </select>
            </div>
          </div>
        </div>

        {/* Study Plans List */}
        <div className="space-y-4">
          {studyPlans.map((plan, planIdx) => (
            <div
              key={plan.date}
              className="bg-white rounded-xl card-shadow p-6 animate-fade-in"
              style={{ animationDelay: `${planIdx * 0.1}s` }}
            >
              {/* Day Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-bold text-gray-900">{plan.date}</h3>
                </div>
                <span className="text-sm text-gray-500">
                  {plan.completed} of {plan.total} completed
                </span>
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {plan.tasks.map((task, taskIdx) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-200 animate-fade-in"
                    style={{ animationDelay: `${(planIdx * 0.1) + (taskIdx * 0.05)}s` }}
                  >
                    <div className="pt-0.5">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 mb-2">{task.name}</p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(task.type)}`}>
                          {task.type}
                        </span>
                        {task.completed && (
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                            Completed
                          </span>
                        )}
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock className="w-3.5 h-3.5" />
                          {task.duration} minutes
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

