"use client";

import { CheckCircle2, Calendar, Clock, BookOpen } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step7Props {
  data: OnboardingData;
}

export default function Step7PlanReady({ data }: Step7Props) {
  const planSummary = {
    totalDuration: "8 weeks",
    sessions: 24,
    minutesPerSession: data.minutesPerSession || 30,
  };

  const exampleSchedule = [
    {
      day: "Monday",
      tasks: [
        { name: "Read: Introduction to Algorithms", type: "learn" },
        { name: "Quiz: Basic Concepts", type: "practice" },
      ],
    },
    {
      day: "Wednesday",
      tasks: [
        { name: "Watch: Data Structures Overview", type: "learn" },
        { name: "Flashcards: Key Terms", type: "practice" },
      ],
    },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        Your study plan is ready!
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Review the plan before activating it for students.
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl card-shadow p-4 text-center">
          <Calendar className="w-6 h-6 text-primary-500 mx-auto mb-2" />
          <p className="text-xs text-gray-400 mb-1">Total Duration</p>
          <p className="text-lg font-bold text-gray-900">{planSummary.totalDuration}</p>
        </div>
        <div className="bg-white rounded-xl card-shadow p-4 text-center">
          <BookOpen className="w-6 h-6 text-primary-500 mx-auto mb-2" />
          <p className="text-xs text-gray-400 mb-1">Study Sessions</p>
          <p className="text-lg font-bold text-gray-900">{planSummary.sessions}</p>
        </div>
        <div className="bg-white rounded-xl card-shadow p-4 text-center">
          <Clock className="w-6 h-6 text-primary-500 mx-auto mb-2" />
          <p className="text-xs text-gray-400 mb-1">Per Session</p>
          <p className="text-lg font-bold text-gray-900">{planSummary.minutesPerSession} min</p>
        </div>
      </div>

      {/* Example Weekly Schedule */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Example Weekly Schedule</h2>
        <div className="space-y-4">
          {exampleSchedule.map((day, idx) => (
            <div key={day.day} className="border-l-2 border-primary-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">{day.day}</h3>
              <ul className="space-y-1">
                {day.tasks.map((task, taskIdx) => (
                  <li key={taskIdx} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                    {task.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

