"use client";

import { Target, BookOpen, Award, Sparkles } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step2Props {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export default function Step2LearningGoal({ data, updateData }: Step2Props) {
  const goals = [
    { id: "exam-preparation", name: "Exam Preparation", icon: Target, description: "Prepare for upcoming exams" },
    { id: "course-completion", name: "Course Completion", icon: BookOpen, description: "Complete course requirements" },
    { id: "certification", name: "Certification", icon: Award, description: "Achieve professional certification" },
    { id: "custom-goal", name: "Custom Goal", icon: Sparkles, description: "Define your own learning objective" },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <Target className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        What's the learning goal?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Help us understand what students are working towards.
      </p>

      {/* Goal Selection */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Goal Type</h2>
        <div className="grid grid-cols-2 gap-4">
          {goals.map((goal) => {
            const Icon = goal.icon;
            const isSelected = data.learningGoal === goal.id;
            return (
              <button
                key={goal.id}
                onClick={() => updateData({ learningGoal: goal.id })}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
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
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">{goal.name}</h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

