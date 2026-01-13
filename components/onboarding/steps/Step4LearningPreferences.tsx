"use client";

import { useState } from "react";
import { Brain, Plus, X } from "lucide-react";

interface Step4LearningPreferencesProps {
  formData: any;
  setFormData: (data: any) => void;
}

export default function Step4LearningPreferences({ formData, setFormData }: Step4LearningPreferencesProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customPreference, setCustomPreference] = useState("");

  const defaultPreferences = [
    { id: "videos", label: "Videos", icon: "🎥" },
    { id: "summaries", label: "Summaries (Text)", icon: "📄" },
    { id: "quizzes", label: "Quizzes", icon: "❓" },
    { id: "flashcards", label: "Flashcards", icon: "🗂️" },
  ];

  const selectedPreferences = formData.learningPreferences || [];
  const customPreferences = formData.customPreferences || [];

  const handleTogglePreference = (prefId: string) => {
    const current = selectedPreferences;
    if (current.includes(prefId)) {
      setFormData({
        ...formData,
        learningPreferences: current.filter((p: string) => p !== prefId),
      });
    } else {
      setFormData({
        ...formData,
        learningPreferences: [...current, prefId],
      });
    }
  };

  const handleAddCustomPreference = () => {
    if (customPreference.trim()) {
      const newCustom = customPreference.trim();
      const newCustomList = [...customPreferences, newCustom];
      setFormData({
        ...formData,
        learningPreferences: [...selectedPreferences, newCustom],
        customPreferences: newCustomList,
      });
      setCustomPreference("");
      setShowCustomInput(false);
    }
  };

  const handleRemoveCustomPreference = (pref: string) => {
    setFormData({
      ...formData,
      learningPreferences: selectedPreferences.filter((p: string) => p !== pref),
      customPreferences: customPreferences.filter((p: string) => p !== pref),
    });
  };

  const allPreferences = [
    ...defaultPreferences,
    ...customPreferences.map((pref: string) => ({ id: pref, label: pref, icon: "✨", isCustom: true })),
  ];

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <Brain className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">How would you like to learn?</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Choose the formats that help you learn best. We'll optimize your plan around these preferences.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {allPreferences.map((pref) => {
          const isSelected = selectedPreferences.includes(pref.id);
          const isCustom = customPreferences.includes(pref.id);

          return (
            <button
              key={pref.id}
              onClick={() => handleTogglePreference(pref.id)}
              className={`group relative p-4 rounded-xl border-2 transition-all duration-200 text-left hover:scale-[1.02] ${
                isSelected
                  ? "border-primary-500 bg-primary-50 shadow-md"
                  : "border-gray-200 hover:border-primary-300 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{pref.icon}</span>
                <span className="flex-1 font-medium text-gray-900">{pref.label}</span>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {isCustom && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveCustomPreference(pref.id);
                    }}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

