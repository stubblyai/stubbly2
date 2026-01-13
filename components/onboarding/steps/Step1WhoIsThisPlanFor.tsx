"use client";

import { Users, User } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step1Props {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export default function Step1WhoIsThisPlanFor({ data, updateData }: Step1Props) {
  const cohorts = [
    { id: "fall-2025-a", name: "Fall 2025 - Section A" },
    { id: "fall-2025-b", name: "Fall 2025 - Section B" },
    { id: "advanced-algorithms", name: "Advanced Algorithms" },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <Users className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        Who is this plan for?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Choose whether this study plan is for an entire cohort or an individual student.
      </p>

      {/* Plan Type Selection */}
      <div className="space-y-4 mb-6">
        <button
          onClick={() => updateData({ planType: "cohort" })}
          className={`w-full p-6 rounded-xl border-2 transition-all duration-200 text-left ${
            data.planType === "cohort"
              ? "border-primary-500 bg-primary-50 card-shadow"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              data.planType === "cohort" ? "bg-primary-500" : "bg-gray-100"
            }`}>
              <Users className={`w-6 h-6 ${data.planType === "cohort" ? "text-white" : "text-gray-400"}`} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Cohort Plan</h3>
              <p className="text-sm text-gray-500">Create a plan for an entire group of students</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => updateData({ planType: "individual" })}
          className={`w-full p-6 rounded-xl border-2 transition-all duration-200 text-left ${
            data.planType === "individual"
              ? "border-primary-500 bg-primary-50 card-shadow"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              data.planType === "individual" ? "bg-primary-500" : "bg-gray-100"
            }`}>
              <User className={`w-6 h-6 ${data.planType === "individual" ? "text-white" : "text-gray-400"}`} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Individual Plan</h3>
              <p className="text-sm text-gray-500">Create a personalized plan for one student</p>
            </div>
          </div>
        </button>
      </div>

      {/* Cohort Selection (only if Cohort Plan is selected) */}
      {data.planType === "cohort" && (
        <div className="bg-white rounded-xl card-shadow p-6 animate-fade-in">
          <label className="block text-sm font-medium text-gray-900 mb-2">Select Cohort</label>
          <select
            value={data.selectedCohort || ""}
            onChange={(e) => updateData({ selectedCohort: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          >
            <option value="">Choose a cohort</option>
            {cohorts.map((cohort) => (
              <option key={cohort.id} value={cohort.id}>
                {cohort.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

