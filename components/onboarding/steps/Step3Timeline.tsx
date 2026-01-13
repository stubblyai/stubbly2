"use client";

import { Calendar } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step3Props {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export default function Step3Timeline({ data, updateData }: Step3Props) {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <Calendar className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        When should students complete this?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Set a timeline to help us structure the learning path.
      </p>

      {/* Date Inputs */}
      <div className="bg-white rounded-xl card-shadow p-6 space-y-6">
        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">Start Date</label>
          <div className="relative">
            <input
              type="date"
              value={data.startDate || ""}
              onChange={(e) => updateData({ startDate: e.target.value })}
              className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
          <p className="mt-2 text-xs text-gray-500">When should students begin?</p>
        </div>

        {/* Target Date */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-2">
            Target Date <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <input
              type="date"
              value={data.targetDate || ""}
              onChange={(e) => updateData({ targetDate: e.target.value })}
              className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              placeholder="dd. mm. yyyy."
            />
            <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
          <p className="mt-2 text-xs text-gray-500">When do they need to finish?</p>
        </div>

        {/* Reminder Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-900">
            <span className="font-semibold">Reminder:</span> Setting a target date helps create a more focused study plan. You can always adjust it later.
          </p>
        </div>
      </div>
    </div>
  );
}

