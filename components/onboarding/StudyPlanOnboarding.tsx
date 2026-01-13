"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import StepIndicator from "./StepIndicator";
import Step1WhoIsThisPlanFor from "./steps/Step1WhoIsThisPlanFor";
import Step2LearningGoal from "./steps/Step2LearningGoal";
import Step3Timeline from "./steps/Step3Timeline";
import Step4TimeCommitment from "./steps/Step4TimeCommitment";
import Step5ContentSelection from "./steps/Step5ContentSelection";
import Step6GeneratingPlan from "./steps/Step6GeneratingPlan";
import Step7PlanReady from "./steps/Step7PlanReady";
import Step8ConfirmActivate from "./steps/Step8ConfirmActivate";

export interface OnboardingData {
  planType: "cohort" | "individual" | null;
  selectedCohort: string | null;
  learningGoal: string | null;
  startDate: string | null;
  targetDate: string | null;
  studyDays: string[];
  minutesPerSession: number;
  contentSource: "course-materials" | "documents" | "topic-based" | null;
  selectedCourse: string | null;
}

interface StudyPlanOnboardingProps {
  returnRoute?: string;
}

export default function StudyPlanOnboarding({ returnRoute = "/study-plan" }: StudyPlanOnboardingProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    planType: null,
    selectedCohort: null,
    learningGoal: null,
    startDate: null,
    targetDate: null,
    studyDays: [],
    minutesPerSession: 30,
    contentSource: null,
    selectedCourse: null,
  });

  const totalSteps = 8;
  const progress = Math.round((currentStep / totalSteps) * 100);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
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

  const handleConfirm = () => {
    // In the future, this would make an API call
    // For now, just navigate back
    router.push(returnRoute);
  };

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const canContinue = () => {
    switch (currentStep) {
      case 1:
        return data.planType !== null && (data.planType === "individual" || data.selectedCohort !== null);
      case 2:
        return data.learningGoal !== null;
      case 3:
        return data.startDate !== null;
      case 4:
        return data.studyDays.length > 0;
      case 5:
        return data.contentSource !== null && (data.contentSource !== "course-materials" || data.selectedCourse !== null);
      case 6:
        return true; // Generating step
      case 7:
        return true; // Review step
      case 8:
        return true; // Confirmation step
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1WhoIsThisPlanFor data={data} updateData={updateData} />;
      case 2:
        return <Step2LearningGoal data={data} updateData={updateData} />;
      case 3:
        return <Step3Timeline data={data} updateData={updateData} />;
      case 4:
        return <Step4TimeCommitment data={data} updateData={updateData} />;
      case 5:
        return <Step5ContentSelection data={data} updateData={updateData} />;
      case 6:
        return <Step6GeneratingPlan data={data} onGenerate={handleNext} />;
      case 7:
        return <Step7PlanReady data={data} />;
      case 8:
        return <Step8ConfirmActivate data={data} onConfirm={handleConfirm} />;
      default:
        return null;
    }
  };

  const getContinueButtonText = () => {
    switch (currentStep) {
      case 6:
        return "Generate Plan";
      case 8:
        return "Confirm & Activate";
      default:
        return "Continue";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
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
          <button
            onClick={handleCancel}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
          >
            Cancel
          </button>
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
          <button
            onClick={currentStep === 6 ? handleNext : currentStep === 8 ? handleConfirm : handleNext}
            disabled={!canContinue()}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all active:scale-[0.98] ${
              canContinue()
                ? "bg-gradient-to-b from-primary-500 to-primary-600 text-white hover:shadow-md hover:scale-105"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {getContinueButtonText()}
            {currentStep !== 6 && currentStep !== 8 && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {currentStep === 8 && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
