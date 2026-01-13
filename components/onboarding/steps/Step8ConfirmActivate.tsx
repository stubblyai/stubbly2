"use client";

import { CheckCircle2, Users, Calendar, Clock } from "lucide-react";
import { OnboardingData } from "../StudyPlanOnboarding";

interface Step8Props {
  data: OnboardingData;
  onConfirm: () => void;
}

export default function Step8ConfirmActivate({ data, onConfirm }: Step8Props) {
  const getCohortName = () => {
    if (data.planType === "cohort" && data.selectedCohort) {
      const cohorts: Record<string, string> = {
        "fall-2025-a": "Fall 2025 - Section A",
        "fall-2025-b": "Fall 2025 - Section B",
        "advanced-algorithms": "Advanced Algorithms",
      };
      return cohorts[data.selectedCohort] || data.selectedCohort;
    }
    return "Individual Student";
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not set";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    } catch {
      return dateString;
    }
  };

  const getScheduleText = () => {
    const daysCount = data.studyDays?.length || 0;
    const minutes = data.minutesPerSession || 30;
    return `${daysCount} days per week - ${minutes} minutes per session`;
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-primary-600" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-3">
        Ready to activate?
      </h1>
      <p className="text-gray-500 text-center mb-8">
        Once activated, students will see this plan in their dashboard.
      </p>

      {/* Plan Details Card */}
      <div className="bg-white rounded-xl card-shadow p-6 mb-6">
        <div className="space-y-6">
          {/* Plan Assignment */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-primary-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Plan Assignment</h3>
              <p className="text-sm text-gray-600">
                This plan will be assigned to {getCohortName()} {data.planType === "cohort" && "(36 students)"}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 text-primary-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Timeline</h3>
              <p className="text-sm text-gray-600">
                Starts {formatDate(data.startDate)}
                {data.targetDate && ` • Ends ${formatDate(data.targetDate)}`}
              </p>
            </div>
          </div>

          {/* Schedule */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Schedule</h3>
              <p className="text-sm text-gray-600">{getScheduleText()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-900">
          Students will receive a notification about the new study plan and can start immediately.
        </p>
      </div>
    </div>
  );
}

