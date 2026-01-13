"use client";

import { useState, useEffect, useRef } from "react";
import { CheckCircle2, Target, BookOpen, Brain, Upload, Edit2, Loader2, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Script from "next/script";

interface Step5ReviewProps {
  formData: any;
  setFormData: (data: any) => void;
  setCurrentStep: (step: number) => void;
}

export default function Step5Review({ formData, setFormData, setCurrentStep }: Step5ReviewProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generationStep, setGenerationStep] = useState<string>("");
  const lottieRef = useRef<HTMLDivElement>(null);
  const goalTypeLabels: Record<string, string> = {
    "exam-date": "Exam date",
    "study-duration": "Study duration",
    "weekly-hours": "Weekly hours",
  };

  const preferenceLabels: Record<string, string> = {
    video: "Video lessons",
    text: "Text summaries",
    quizzes: "Quizzes",
    flashcards: "Flashcards",
    mixed: "Mixed learning",
  };

  const handleCreatePlan = async () => {
    if (!user) {
      setError("Please sign in to create a study plan");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGenerationStep("Preparing your study plan...");

    try {
      // Calculate study duration weeks
      let studyDurationWeeks = 4; // default
      if (formData.studyDuration) {
        if (formData.studyDuration.unit === "weeks") {
          studyDurationWeeks = parseInt(formData.studyDuration.value) || 4;
        } else if (formData.studyDuration.unit === "months") {
          studyDurationWeeks = (parseInt(formData.studyDuration.value) || 1) * 4;
        }
      }

      // Calculate weekly hours (convert to minutes per day)
      const weeklyHours = parseInt(formData.weeklyHours) || 5;
      const dailyMinutes = Math.round((weeklyHours * 60) / 7); // Convert to minutes per day

      // Prepare learning preferences
      const learningPreferences = formData.learningPreferences || [];
      const prefs = {
        video: learningPreferences.includes("videos"),
        summary: learningPreferences.includes("summaries"),
        quiz: learningPreferences.includes("quizzes"),
        flashcards: learningPreferences.includes("flashcards"),
      };

      // Extract materials text (simplified - in real app, extract from PDFs/images)
      const extractedMaterials = formData.materials?.join("\n\n") || "";

      setGenerationStep("Analyzing your preferences...");

      const response = await fetch("/api/study-plans/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          examDate: formData.examDate || null,
          studyDurationWeeks,
          weeklyHours: dailyMinutes,
          subjects: formData.topics || [],
          learningPreferences: prefs,
          extractedMaterials,
        }),
      });

      setGenerationStep("Generating personalized sessions...");

      const result = await response.json();

      if (!result.success) {
        setError(result.error || "Failed to create study plan");
        setIsGenerating(false);
        setGenerationStep("");
        return;
      }

      setGenerationStep("Finalizing your plan...");

      // Small delay to show final step
      await new Promise(resolve => setTimeout(resolve, 500));

      // Move to success step
      setCurrentStep(6);
    } catch (err: any) {
      console.error("Error creating study plan:", err);
      setError(err.message || "An unexpected error occurred");
      setIsGenerating(false);
      setGenerationStep("");
    }
  };

  // Load Lottie animation when modal opens
  useEffect(() => {
    if (isGenerating && lottieRef.current) {
      const loadLottie = async () => {
        try {
          if (!customElements.get("dotlottie-wc")) {
            await customElements.whenDefined("dotlottie-wc");
          }

          if (lottieRef.current && !lottieRef.current.querySelector("dotlottie-wc")) {
            const lottieElement = document.createElement("dotlottie-wc");
            lottieElement.setAttribute("src", "https://lottie.host/97053948-908d-4633-bf57-c86372c10919/ayVga3qmfj.lottie");
            lottieElement.setAttribute("style", "width: 200px; height: 200px");
            lottieElement.setAttribute("autoplay", "true");
            lottieElement.setAttribute("loop", "true");
            lottieRef.current.appendChild(lottieElement);
          }
        } catch (error) {
          console.error("Error loading Lottie:", error);
        }
      };

      loadLottie();
    }
  }, [isGenerating]);

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Review your study plan</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Review your selections and make any final adjustments
      </p>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4 mb-6">
        {/* Goal Type */}
        <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">Goal</h3>
            </div>
            <button
              onClick={() => setCurrentStep(1)}
              className="text-primary-500 hover:text-primary-600 transition-colors"
              aria-label="Edit Goal"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-gray-700">
            {formData.goalType ? goalTypeLabels[formData.goalType] : "Not selected"}
            {formData.customGoal && ` - ${formData.customGoal}`}
          </p>
        </div>

        {/* Topics */}
        <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">Topics</h3>
            </div>
            <button
              onClick={() => setCurrentStep(2)}
              className="text-primary-500 hover:text-primary-600 transition-colors"
              aria-label="Edit Topics"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.topics || []).length > 0 ? (
              (formData.topics || []).map((topic: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-700"
                >
                  {topic}
                </span>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No topics selected</p>
            )}
          </div>
        </div>

        {/* Learning Preferences */}
        <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Brain className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">Learning Preferences</h3>
            </div>
            <button
              onClick={() => setCurrentStep(4)}
              className="text-primary-500 hover:text-primary-600 transition-colors"
              aria-label="Edit Learning Preferences"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.learningPreferences || []).length > 0 ? (
              (formData.learningPreferences || []).map((pref: string, index: number) => {
                const prefLabels: Record<string, string> = {
                  videos: "Videos",
                  summaries: "Summaries (Text)",
                  quizzes: "Quizzes",
                  flashcards: "Flashcards",
                  "practice-questions": "Practice Questions",
                };
                return (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-700"
                  >
                    {prefLabels[pref] || pref}
                  </span>
                );
              })
            ) : (
              <p className="text-gray-500 text-sm">No preferences selected</p>
            )}
          </div>
        </div>

        {/* Materials */}
        <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Upload className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">Materials</h3>
            </div>
            <button
              onClick={() => setCurrentStep(3)}
              className="text-primary-500 hover:text-primary-600 transition-colors"
              aria-label="Edit Materials"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </div>
          {(formData.materials || []).length > 0 ? (
            <div className="space-y-2">
              {(formData.materials || []).map((material: string, index: number) => (
                <div key={index} className="text-sm text-gray-700 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                  {material}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No materials added</p>
          )}
        </div>
      </div>

      <div className="flex gap-3 pt-6 border-t border-gray-200">
        <button
          onClick={() => setCurrentStep(4)}
          disabled={isGenerating}
          className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={handleCreatePlan}
          disabled={isGenerating}
          className="flex-1 px-6 py-3 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Creating Plan...
            </>
          ) : (
            "Create Plan"
          )}
        </button>
      </div>

      {/* Loading Modal */}
      {isGenerating && (
        <>
          <Script src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js" strategy="lazyOnload" />
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-slide-up">
              {/* Lottie Animation Container */}
              <div ref={lottieRef} className="flex justify-center mb-6" />

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary-600" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
                Generating your study plan
              </h2>
              <p className="text-gray-500 text-center mb-6">
                {generationStep || "Our AI is creating a personalized learning schedule based on your inputs."}
              </p>

              {/* Loading Card */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex flex-col items-center justify-center">
                  {/* Spinner */}
                  <div className="relative w-16 h-16 mb-4">
                    <div className="absolute inset-0 border-4 border-primary-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  
                  <p className="text-sm font-medium text-gray-900 mb-1">This will take just a moment...</p>
                  <p className="text-xs text-gray-500 text-center">
                    We're structuring daily sessions, balancing task types, and optimizing for retention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

