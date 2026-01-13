"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";

interface Step2SelectTopicsProps {
  formData: any;
  setFormData: (data: any) => void;
}

export default function Step2SelectTopics({ formData, setFormData }: Step2SelectTopicsProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customTopic, setCustomTopic] = useState("");

  const topics = [
    "Calculus",
    "Linear Algebra",
    "Physics",
    "Chemistry",
    "Algorithms",
  ];

  const handleToggleTopic = (topic: string) => {
    const currentTopics = formData.topics || [];
    if (currentTopics.includes(topic)) {
      setFormData({
        ...formData,
        topics: currentTopics.filter((t: string) => t !== topic),
      });
    } else {
      setFormData({
        ...formData,
        topics: [...currentTopics, topic],
      });
    }
  };

  const handleAddCustomTopic = () => {
    if (customTopic.trim()) {
      const newTopics = [...(formData.topics || []), customTopic.trim()];
      const newCustomTopics = [...(formData.customTopics || []), customTopic.trim()];
      setFormData({
        ...formData,
        topics: newTopics,
        customTopics: newCustomTopics,
      });
      setCustomTopic("");
      setShowCustomInput(false);
    }
  };

  const handleRemoveCustomTopic = (topic: string) => {
    setFormData({
      ...formData,
      topics: (formData.topics || []).filter((t: string) => t !== topic),
      customTopics: (formData.customTopics || []).filter((t: string) => t !== topic),
    });
  };

  const allTopics = [...topics, ...(formData.customTopics || [])];
  const selectedTopics = formData.topics || [];

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Select Topics</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Choose the subjects you want to study
      </p>

      <div className="space-y-3 mb-6">
        {allTopics.map((topic) => {
          const isSelected = selectedTopics.includes(topic);
          const isCustom = (formData.customTopics || []).includes(topic);

          return (
            <div
              key={topic}
              className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-200 ${
                isSelected
                  ? "border-primary-500 bg-primary-50 shadow-sm"
                  : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
              }`}
            >
              <button
                onClick={() => handleToggleTopic(topic)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                  isSelected
                    ? "bg-primary-500 border-primary-500"
                    : "border-gray-300"
                }`}
              >
                {isSelected && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <span className="flex-1 text-left font-medium text-gray-900">{topic}</span>
              {isCustom && (
                <button
                  onClick={() => handleRemoveCustomTopic(topic)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={() => setShowCustomInput(!showCustomInput)}
        className="w-full flex items-center justify-center gap-2 py-3 text-primary-500 font-medium hover:bg-primary-50 rounded-lg transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add custom topic
      </button>

      {showCustomInput && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-slide-up">
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="Enter custom topic"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 mb-3"
            onKeyPress={(e) => e.key === "Enter" && handleAddCustomTopic()}
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCustomTopic}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              Add Topic
            </button>
            <button
              onClick={() => {
                setShowCustomInput(false);
                setCustomTopic("");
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

