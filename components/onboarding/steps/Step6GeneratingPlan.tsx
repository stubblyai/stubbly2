"use client";

import { Zap } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step6Props {
  data: OnboardingData;
  onGenerate: () => void;
}

export default function Step6GeneratingPlan({ data, onGenerate }: Step6Props) {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <Zap className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        Generating your study plan
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Our AI is creating a personalized learning schedule based on your inputs.
      </p>

      {/* Loading Card */}
      <div className="bg-white rounded-xl card-shadow p-12">
        <div className="flex flex-col items-center justify-center">
          {/* Spinner */}
          <div className="relative w-20 h-20 mb-6">
            <div className="absolute inset-0 border-4 border-primary-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
          </div>
          
          <p className="text-lg font-medium text-gray-900 mb-2">This will take just a moment...</p>
          <p className="text-sm text-gray-500 text-center max-w-md">
            We're structuring daily sessions, balancing task types, and optimizing for retention.
          </p>
        </div>
      </div>
    </div>
  );
}

