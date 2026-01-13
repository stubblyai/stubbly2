"use client";

import { TrendingUp, BarChart3, AlertTriangle, Plus, MessageSquare, Bell, User } from "lucide-react";

export default function InstructorAnalyticsContent() {
  const stats = [
    {
      title: "Completion Rate",
      value: "78%",
      icon: TrendingUp,
    },
    {
      title: "Avg. Quiz Score",
      value: "82%",
      icon: BarChart3,
    },
    {
      title: "At-Risk Students",
      value: "12",
      icon: AlertTriangle,
      valueColor: "text-red-600",
    },
  ];

  const masteryTopics = [
    { name: "Algorithms", percentage: 85, students: 120, color: "bg-green-500" },
    { name: "Data Structures", percentage: 78, students: 115, color: "bg-orange-500" },
    { name: "Complexity Analysis", percentage: 72, students: 108, color: "bg-orange-500" },
    { name: "Sorting Algorithms", percentage: 68, students: 95, color: "bg-orange-500" },
  ];

  const atRiskStudents = [
    {
      id: 1,
      name: "Sarah Johnson",
      initials: "SJ",
      riskLevel: "High Risk",
      completion: 45,
      quizScore: 62,
    },
    {
      id: 2,
      name: "Michael Chen",
      initials: "MC",
      riskLevel: "High Risk",
      completion: 38,
      quizScore: 55,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      initials: "ER",
      riskLevel: "Medium Risk",
      completion: 52,
      quizScore: 68,
    },
  ];

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Analytics</h1>
            <p className="text-gray-500 text-sm">Track performance and identify areas for improvement</p>
          </div>
          <div className="flex items-center gap-3">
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
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Scope</label>
              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
                <option>Cohort</option>
                <option>Course</option>
                <option>All</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-400 mb-1.5">Select cohort</label>
              <select className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
                <option>Fall 2025 - Section A</option>
                <option>Advanced Algorithms</option>
              </select>
            </div>
          </div>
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
                    <p className={`text-2xl font-bold ${stat.valueColor || "text-gray-900"}`}>{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg ${stat.valueColor ? "bg-red-50" : "bg-primary-50"} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.valueColor ? "text-red-500" : "text-primary-500"}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mastery by Topic */}
          <div className="lg:col-span-2 bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Mastery by Topic</h2>
              <button className="text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors">
                View Details
              </button>
            </div>
            <div className="space-y-4">
              {masteryTopics.map((topic, idx) => (
                <div
                  key={topic.name}
                  className="animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{topic.name}</span>
                    <span className="text-sm text-gray-500">
                      {topic.percentage}% • {topic.students} students
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div
                      className={`${topic.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${topic.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* At-Risk Students */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h2 className="text-lg font-bold text-gray-900">At-Risk Students</h2>
            </div>
            <div className="space-y-4">
              {atRiskStudents.map((student, idx) => (
                <div
                  key={student.id}
                  className="p-4 rounded-lg border border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-all duration-200 animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-semibold">{student.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">{student.name}</h3>
                      <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                        {student.riskLevel}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Completion</p>
                      <p className="text-sm font-semibold text-gray-900">{student.completion}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Quiz Score</p>
                      <p className="text-sm font-semibold text-gray-900">{student.quizScore}%</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 text-xs font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors flex items-center justify-center gap-1.5">
                      <Plus className="w-3.5 h-3.5" />
                      Add Task
                    </button>
                    <button className="flex-1 px-3 py-2 text-xs font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      Send Nudge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

