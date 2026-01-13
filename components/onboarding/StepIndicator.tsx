"use client";

import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  progress: number;
}

export default function StepIndicator({ currentStep, totalSteps, progress }: StepIndicatorProps) {
  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-4">
        {/* Step Circles */}
        <div className="flex items-center justify-between mb-4">
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => {
            const isActive = step === currentStep;
            const isCompleted = step < currentStep;
            const isPending = step > currentStep;
            
            return (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? "border-primary-500 bg-primary-500 scale-110"
                        : isCompleted
                        ? "border-primary-500 bg-primary-500"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5 text-white stroke-[3]" />
                    ) : isPending ? (
                      <div className="w-4 h-4 rounded-full bg-gray-300" />
                    ) : null}
                  </div>
                  <span className={`text-xs mt-2 font-medium transition-colors ${
                    isActive ? "text-primary-600" : isCompleted ? "text-primary-500" : "text-gray-400"
                  }`}>
                    Step {step}
                  </span>
                </div>
                {step < totalSteps && (
                  <div className={`flex-1 h-0.5 mx-2 transition-all duration-500 ${
                    step < currentStep ? "bg-primary-500" : "bg-gray-200"
                  }`} />
                )}
              </div>
            );
          })}
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
