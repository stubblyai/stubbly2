"use client";

import { BookOpen, Plus, Bell, User } from "lucide-react";

export default function InstructorCoursesContent() {
  const courses = [
    {
      id: 1,
      name: "Introduction to Computer Science",
      subject: "Computer Science",
      cohorts: 2,
      students: 136,
      materials: 12,
    },
    {
      id: 2,
      name: "Advanced Data Structures",
      subject: "Computer Science",
      cohorts: 1,
      students: 89,
      materials: 8,
    },
  ];

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Courses</h1>
            <p className="text-gray-500 text-sm">Manage your courses and materials</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md hover:scale-105 transition-all active:scale-[0.95] flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Course
            </button>
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className="bg-white rounded-xl card-shadow p-6 hover:card-shadow-hover transition-all duration-200 cursor-pointer animate-fade-in group"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-primary-500" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{course.name}</h3>
              <p className="text-sm text-gray-500 mb-6">{course.subject}</p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Cohorts</p>
                  <p className="text-lg font-semibold text-gray-900">{course.cohorts}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Students</p>
                  <p className="text-lg font-semibold text-gray-900">{course.students}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Materials</p>
                  <p className="text-lg font-semibold text-gray-900">{course.materials}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

