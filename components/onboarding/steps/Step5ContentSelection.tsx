"use client";

import { BookOpen, FileText, Sparkles } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step5Props {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export default function Step5ContentSelection({ data, updateData }: Step5Props) {
  const contentSources = [
    {
      id: "course-materials",
      name: "Use Course Materials",
      description: "Build from existing course content",
      icon: BookOpen,
    },
    {
      id: "documents",
      name: "Select Documents",
      description: "Choose specific PDFs or documents",
      icon: FileText,
    },
    {
      id: "topic-based",
      name: "Topic-Based Plan",
      description: "Start from scratch with topics",
      icon: Sparkles,
    },
  ];

  const courses = [
    { id: "cs101", name: "Introduction to Computer Science" },
    { id: "cs201", name: "Advanced Data Structures" },
    { id: "math101", name: "Calculus I" },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        What content will students learn?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Select the materials that will form the foundation of this study plan.
      </p>

      {/* Content Source Selection */}
      <div className="bg-white rounded-xl card-shadow p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Content Source</h2>
        {contentSources.map((source) => {
          const Icon = source.icon;
          const isSelected = data.contentSource === source.id;
          return (
            <button
              key={source.id}
              onClick={() => updateData({ contentSource: source.id as any })}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                isSelected
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isSelected ? "bg-primary-500" : "bg-gray-100"
                }`}>
                  <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-gray-400"}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{source.name}</h3>
                  <p className="text-sm text-gray-500">{source.description}</p>
                </div>
              </div>
            </button>
          );
        })}

        {/* Course Selection (only if Course Materials is selected) */}
        {data.contentSource === "course-materials" && (
          <div className="mt-6 pt-6 border-t border-gray-100 animate-fade-in">
            <label className="block text-sm font-medium text-gray-900 mb-2">Select Course</label>
            <select
              value={data.selectedCourse || ""}
              onChange={(e) => updateData({ selectedCourse: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            >
              <option value="">Choose a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

