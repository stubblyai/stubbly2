"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Script from "next/script";
import StepIndicator from "./StepIndicator";
import Step1GoalType from "./steps/Step1GoalType";
import Step2SelectTopics from "./steps/Step2SelectTopics";
import Step4AddMaterials from "./steps/Step4AddMaterials";
import Step4LearningPreferences from "./steps/Step4LearningPreferences";
import Step5Review from "./steps/Step5Review";
import Step6Success from "./steps/Step6Success";

export interface StudentOnboardingData {
  goalType: string | null;
  customGoal: string | null;
  examDate: string | null;
  studyDuration: { value: string; unit: string } | null;
  weeklyHours: string | null;
  topics: string[];
  customTopics: string[];
  materials: string[];
  learningPreferences: string[];
  customPreferences: string[];
}

interface StudentStudyPlanOnboardingProps {
  returnRoute?: string;
}

export default function StudentStudyPlanOnboarding({ returnRoute = "/study-plan" }: StudentStudyPlanOnboardingProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<StudentOnboardingData>({
    goalType: null,
    customGoal: null,
    examDate: null,
    studyDuration: null,
    weeklyHours: null,
    topics: [],
    customTopics: [],
    materials: [],
    learningPreferences: [],
    customPreferences: [],
  });

  const totalSteps = 5;
  const progress = Math.round((currentStep / totalSteps) * 100);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
    // Step 5 (review) handles its own submission via Step5Review component
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.push(returnRoute);
    }
  };

  const handleCancel = () => {
    router.push(returnRoute);
  };

  const canContinue = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.examDate !== null &&
          formData.examDate !== "" &&
          formData.studyDuration !== null &&
          formData.studyDuration.value !== "" &&
          formData.weeklyHours !== null &&
          formData.weeklyHours !== ""
        );
      case 2:
        return formData.topics.length > 0;
      case 3:
        return formData.materials.length > 0 || true; // Materials optional
      case 4:
        return formData.learningPreferences.length > 0;
      case 5:
        return true; // Review step
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1GoalType formData={formData} setFormData={setFormData} />;
      case 2:
        return <Step2SelectTopics formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step4AddMaterials formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4LearningPreferences formData={formData} setFormData={setFormData} />;
      case 5:
        return <Step5Review formData={formData} setFormData={setFormData} setCurrentStep={setCurrentStep} />;
      case 6:
        return <Step6Success onRedirect={() => router.push(returnRoute)} />;
      default:
        return null;
    }
  };

  const getContinueButtonText = () => {
    if (currentStep === 5) {
      return "Create Plan";
    }
    return "Continue";
  };

  // Hide footer on success screen
  if (currentStep === 6) {
    return (
      <>
        <Script src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js" strategy="lazyOnload" />
        <div className="min-h-screen bg-gray-50">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <div
              key={currentStep}
              className="animate-fade-in"
              style={{
                animation: "fadeIn 0.4s ease-in-out, slideUp 0.4s ease-out",
              }}
            >
              {renderStep()}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Study Plan
          </button>
          <div className="flex items-center">
            <Image
              src="/stubbly-logo.png"
              alt="Stubbly.ai"
              width={120}
              height={28}
              className="h-7 w-auto"
              priority
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 00-2-2H8a2 2 0 00-2 2v.341C4.67 6.165 3 8.388 3 11v3.159c0 .538-.214 1.055-.595 1.436L1 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <StepIndicator currentStep={currentStep} totalSteps={totalSteps} progress={progress} />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 pb-32">
        <div
          key={currentStep}
          className="animate-fade-in"
          style={{
            animation: "fadeIn 0.4s ease-in-out, slideUp 0.4s ease-out",
          }}
        >
          {renderStep()}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all active:scale-[0.98]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          {currentStep !== 5 && (
            <button
              onClick={handleNext}
              disabled={!canContinue()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all active:scale-[0.98] ${
                canContinue()
                  ? "bg-gradient-to-b from-primary-500 to-primary-600 text-white hover:shadow-md hover:scale-105"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {getContinueButtonText()}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

