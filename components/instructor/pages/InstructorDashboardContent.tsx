"use client";

import { Users, UsersRound, TrendingUp, AlertTriangle, Eye } from "lucide-react";

export default function InstructorDashboardContent() {
  const stats = [
    {
      title: "Total Students",
      value: "225",
      icon: Users,
    },
    {
      title: "Active Cohorts",
      value: "2",
      icon: UsersRound,
    },
    {
      title: "Avg. Completion",
      value: "72%",
      icon: TrendingUp,
    },
  ];

  const activeCohorts = [
    {
      id: 1,
      name: "Fall 2025 - Section A",
      course: "Introduction to Computer Science",
      students: 136,
      completion: 78,
      atRisk: 12,
    },
    {
      id: 2,
      name: "Advanced Algorithms",
      course: "Computer Science 201",
      students: 89,
      completion: 65,
      atRisk: 8,
    },
  ];

  const atRiskStudents = [
    {
      id: 1,
      name: "Sarah Johnson",
      course: "Fall 2025 - Section A",
      completion: 45,
      lastActive: "3 days ago",
    },
    {
      id: 2,
      name: "Michael Chen",
      course: "Fall 2025 - Section A",
      completion: 38,
      lastActive: "5 days ago",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      course: "Advanced Algorithms",
      completion: 52,
      lastActive: "2 days ago",
    },
  ];

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
          <p className="text-gray-500 text-sm">Overview of your courses and students</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover transition-all duration-200 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-500" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Cohorts */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Active Cohorts</h2>
              <button className="text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {activeCohorts.map((cohort, idx) => (
                <div
                  key={cohort.id}
                  className="p-4 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-200 animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{cohort.name}</h3>
                      <p className="text-sm text-gray-500">{cohort.course}</p>
                    </div>
                    <button className="px-3 py-1.5 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                      View
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Students</p>
                      <p className="text-sm font-semibold text-gray-900">{cohort.students}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Completion</p>
                      <p className="text-sm font-semibold text-gray-900">{cohort.completion}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">At Risk</p>
                      <p className="text-sm font-semibold text-red-600">{cohort.atRisk}</p>
                    </div>
                  </div>
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-primary-400 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${cohort.completion}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* At-Risk Students */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-bold text-gray-900">At-Risk Students</h2>
              </div>
            </div>
            <div className="space-y-3">
              {atRiskStudents.map((student, idx) => (
                <div
                  key={student.id}
                  className="p-4 rounded-lg border border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-all duration-200 animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{student.name}</h3>
                      <p className="text-sm text-gray-500 mb-1">{student.course}</p>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-gray-400">Completion: <span className="text-red-600 font-semibold">{student.completion}%</span></span>
                        <span className="text-xs text-gray-400">{student.lastActive}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button className="w-full mt-4 px-4 py-2.5 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                View All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

