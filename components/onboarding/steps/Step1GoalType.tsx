"use client";

import { useState } from "react";
import { Target, ChevronDown } from "lucide-react";

interface Step1GoalTypeProps {
  formData: any;
  setFormData: (data: any) => void;
}

export default function Step1GoalType({ formData, setFormData }: Step1GoalTypeProps) {
  const [openInput, setOpenInput] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setOpenInput(openInput === id ? null : id);
  };

  const handleExamDateChange = (value: string) => {
    setFormData({ ...formData, examDate: value });
  };

  const handleStudyDurationChange = (value: string, unit: string) => {
    setFormData({ ...formData, studyDuration: { value, unit } });
    setOpenInput(null);
  };

  const handleWeeklyHoursChange = (value: string) => {
    setFormData({ ...formData, weeklyHours: value });
    setOpenInput(null);
  };

  const formatDisplayValue = (id: string) => {
    if (id === "exam-date") {
      return formData.examDate || null;
    } else if (id === "study-duration") {
      if (formData.studyDuration?.value && formData.studyDuration?.unit) {
        return `${formData.studyDuration.value} ${formData.studyDuration.unit}`;
      }
      return null;
    } else if (id === "weekly-hours") {
      return formData.weeklyHours ? `${formData.weeklyHours} hours` : null;
    }
    return null;
  };

  const isCardFilled = (id: string) => {
    if (id === "exam-date") {
      return !!formData.examDate;
    } else if (id === "study-duration") {
      return !!(formData.studyDuration?.value && formData.studyDuration?.unit);
    } else if (id === "weekly-hours") {
      return !!formData.weeklyHours;
    }
    return false;
  };

  const parameters = [
    { id: "exam-date", label: "Exam date", icon: "📅" },
    { id: "study-duration", label: "Study duration", icon: "⏱️" },
    { id: "weekly-hours", label: "Weekly hours", icon: "📊" },
  ];

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <Target className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Study Parameters</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Provide your study parameters to create a personalized plan.
      </p>

      <div className="space-y-3 mb-6">
        {parameters.map((param) => {
          const isFilled = isCardFilled(param.id);
          const displayValue = formatDisplayValue(param.id);
          const isOpen = openInput === param.id;

          return (
            <div key={param.id}>
              <button
                onClick={() => handleCardClick(param.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-200 ${
                  isFilled
                    ? "border-primary-500 bg-primary-50 shadow-sm"
                    : isOpen
                    ? "border-primary-500 bg-primary-50 shadow-sm"
                    : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
                }`}
              >
                <span className="text-2xl">{param.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium text-gray-900">{param.label}</div>
                  {displayValue && (
                    <div className="text-sm text-primary-600 font-medium mt-0.5">{displayValue}</div>
                  )}
                </div>
                {isFilled && (
                  <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>

              {isOpen && (
                <div className="mt-3 p-4 bg-primary-50 rounded-lg border border-primary-100 animate-slide-up">
                  {param.id === "exam-date" && (
                    <>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Exam Date</label>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg bg-white">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <input
                            type="date"
                            value={formData.examDate || ""}
                            onChange={(e) => handleExamDateChange(e.target.value)}
                            className="flex-1 outline-none text-sm"
                            autoFocus
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {param.id === "study-duration" && (
                    <>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Study Duration</label>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg bg-white">
                          <input
                            type="number"
                            placeholder="Enter duration"
                            value={formData.studyDuration?.value || ""}
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormData({
                                ...formData,
                                studyDuration: { value, unit: formData.studyDuration?.unit || "weeks" },
                              });
                            }}
                            className="flex-1 outline-none text-sm"
                            min="1"
                            autoFocus
                          />
                        </div>
                        <div className="relative">
                          <select
                            value={formData.studyDuration?.unit || "weeks"}
                            onChange={(e) => {
                              setFormData({
                                ...formData,
                                studyDuration: {
                                  value: formData.studyDuration?.value || "",
                                  unit: e.target.value,
                                },
                              });
                            }}
                            className="px-4 py-2.5 border border-gray-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm pr-8"
                          >
                            <option value="weeks">Weeks</option>
                            <option value="months">Months</option>
                          </select>
                          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                        <button
                          onClick={() => {
                            if (formData.studyDuration?.value) {
                              setOpenInput(null);
                            }
                          }}
                          className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </>
                  )}

                  {param.id === "weekly-hours" && (
                    <>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Weekly Hours</label>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg bg-white">
                          <input
                            type="number"
                            placeholder="Enter hours per week"
                            value={formData.weeklyHours || ""}
                            onChange={(e) => handleWeeklyHoursChange(e.target.value)}
                            className="flex-1 outline-none text-sm"
                            min="1"
                            autoFocus
                          />
                          <span className="text-sm text-gray-400">hours</span>
                        </div>
                        <button
                          onClick={() => {
                            if (formData.weeklyHours) {
                              setOpenInput(null);
                            }
                          }}
                          className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                        >
                          Done
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
