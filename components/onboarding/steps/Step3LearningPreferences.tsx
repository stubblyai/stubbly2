"use client";

import { useState } from "react";
import { Brain } from "lucide-react";

interface Step3LearningPreferencesProps {
  formData: any;
  setFormData: (data: any) => void;
}

export default function Step3LearningPreferences({ formData, setFormData }: Step3LearningPreferencesProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customPreference, setCustomPreference] = useState("");

  const preferences = [
    { id: "video", label: "Video lessons", icon: "🎥" },
    { id: "text", label: "Text summaries", icon: "📝" },
    { id: "quizzes", label: "Quizzes", icon: "❓" },
    { id: "flashcards", label: "Flashcards", icon: "🎴" },
    { id: "mixed", label: "Mixed learning", icon: "🔀" },
  ];

  const handleTogglePreference = (prefId: string) => {
    const currentPrefs = formData.learningPreferences || [];
    if (currentPrefs.includes(prefId)) {
      setFormData({
        ...formData,
        learningPreferences: currentPrefs.filter((p: string) => p !== prefId),
      });
    } else {
      setFormData({
        ...formData,
        learningPreferences: [...currentPrefs, prefId],
      });
    }
  };

  const handleAddCustomPreference = () => {
    if (customPreference.trim()) {
      const newPrefs = [...(formData.learningPreferences || []), customPreference.trim()];
      const newCustomPrefs = [...(formData.customPreferences || []), customPreference.trim()];
      setFormData({
        ...formData,
        learningPreferences: newPrefs,
        customPreferences: newCustomPrefs,
      });
      setCustomPreference("");
      setShowCustomInput(false);
    }
  };

  const handleRemoveCustomPreference = (pref: string) => {
    setFormData({
      ...formData,
      learningPreferences: (formData.learningPreferences || []).filter((p: string) => p !== pref),
      customPreferences: (formData.customPreferences || []).filter((p: string) => p !== pref),
    });
  };

  const selectedPrefs = formData.learningPreferences || [];
  const customPrefs = formData.customPreferences || [];

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <Brain className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">How do you prefer to learn?</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Select the learning styles that work best for you
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {preferences.map((pref) => {
          const isSelected = selectedPrefs.includes(pref.id);
          return (
            <button
              key={pref.id}
              onClick={() => handleTogglePreference(pref.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                isSelected
                  ? "border-primary-500 bg-primary-50 shadow-md"
                  : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <span className="text-4xl">{pref.icon}</span>
                <span className="font-medium text-gray-900">{pref.label}</span>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {customPrefs.length > 0 && (
        <div className="mb-6 space-y-3">
          {customPrefs.map((pref: string) => (
            <div
              key={pref}
              className="flex items-center justify-between p-4 bg-primary-50 rounded-lg border border-primary-200"
            >
              <span className="font-medium text-gray-900">{pref}</span>
              <button
                onClick={() => handleRemoveCustomPreference(pref)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setShowCustomInput(!showCustomInput)}
        className="w-full flex items-center justify-center gap-2 py-3 text-primary-500 font-medium hover:bg-primary-50 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add custom preference
      </button>

      {showCustomInput && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-slide-up">
          <input
            type="text"
            value={customPreference}
            onChange={(e) => setCustomPreference(e.target.value)}
            placeholder="Enter custom learning preference"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 mb-3"
            onKeyPress={(e) => e.key === "Enter" && handleAddCustomPreference()}
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCustomPreference}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              Add Preference
            </button>
            <button
              onClick={() => {
                setShowCustomInput(false);
                setCustomPreference("");
              }}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

