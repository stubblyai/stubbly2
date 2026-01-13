"use client";

import { Clock, Calendar } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";
import { useState } from "react";

interface Step4Props {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export default function Step4TimeCommitment({ data, updateData }: Step4Props) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dayKeys = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

  const toggleDay = (day: string) => {
    const currentDays = data.studyDays || [];
    if (currentDays.includes(day)) {
      updateData({ studyDays: currentDays.filter((d) => d !== day) });
    } else {
      updateData({ studyDays: [...currentDays, day] });
    }
  };

  const weeklyWorkload = (data.studyDays?.length || 0) * data.minutesPerSession;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
          <Clock className="w-8 h-8 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        How much time can students commit?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Help us create a realistic study schedule that fits their availability.
      </p>

      {/* Main Card */}
      <div className="bg-white rounded-xl card-shadow p-6 space-y-6">
        {/* Study Days */}
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-3">Study Days</label>
          <div className="flex gap-2 flex-wrap">
            {days.map((day, idx) => {
              const dayKey = dayKeys[idx];
              const isSelected = data.studyDays?.includes(dayKey) || false;
              return (
                <button
                  key={day}
                  onClick={() => toggleDay(dayKey)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-primary-500 text-white"
                      : "bg-white border border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-gray-500">Select which days students will study</p>
        </div>

        {/* Minutes per Session */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-900">Minutes per Session</label>
            <span className="text-2xl font-bold text-primary-600">{data.minutesPerSession} min</span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="20"
              max="45"
              value={data.minutesPerSession}
              onChange={(e) => updateData({ minutesPerSession: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              style={{
                background: `linear-gradient(to right, rgb(81, 13, 234) 0%, rgb(81, 13, 234) ${((data.minutesPerSession - 20) / 25) * 100}%, rgb(229, 231, 235) ${((data.minutesPerSession - 20) / 25) * 100}%, rgb(229, 231, 235) 100%)`,
              }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-500">20 min</span>
            <span className="text-xs text-gray-500">45 min</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">We recommend 25-40 minutes per session</p>
        </div>

        {/* Weekly Workload Summary */}
        {data.studyDays && data.studyDays.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Weekly Workload</p>
              <p className="text-sm text-blue-600">
                {data.studyDays.length} days × {data.minutesPerSession} min = {weeklyWorkload} minutes per week
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

