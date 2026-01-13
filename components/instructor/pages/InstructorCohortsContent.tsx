"use client";

import { Users, TrendingUp, AlertTriangle, Plus, Bell, User, Eye } from "lucide-react";

export default function InstructorCohortsContent() {
  const cohorts = [
    {
      id: 1,
      name: "Fall 2025 - Section A",
      course: "Introduction to Computer Science",
      startDate: "Started Sep 1, 2025",
      students: 136,
      completion: 78,
      atRisk: 12,
    },
    {
      id: 2,
      name: "Advanced Algorithms",
      course: "Computer Science 201",
      startDate: "Started Sep 15, 2025",
      students: 89,
      completion: 65,
      atRisk: 8,
    },
  ];

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Cohorts</h1>
            <p className="text-gray-500 text-sm">Manage student groups and track progress</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md hover:scale-105 transition-all active:scale-[0.95] flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Cohort
            </button>
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Cohorts List */}
        <div className="space-y-4">
          {cohorts.map((cohort, idx) => (
            <div
              key={cohort.id}
              className="bg-white rounded-xl card-shadow p-6 hover:card-shadow-hover transition-all duration-200 animate-fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{cohort.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{cohort.course}</p>
                  <p className="text-xs text-gray-400">{cohort.startDate}</p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
              </div>
              <div className="grid grid-cols-3 gap-6 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Students</p>
                    <p className="text-lg font-semibold text-gray-900">{cohort.students}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Completion</p>
                    <p className="text-lg font-semibold text-gray-900">{cohort.completion}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">At Risk</p>
                    <p className="text-lg font-semibold text-red-600">{cohort.atRisk}</p>
                  </div>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary-500 to-primary-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${cohort.completion}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

