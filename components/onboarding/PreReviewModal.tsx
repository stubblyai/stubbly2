"use client";

import { useEffect, useState } from "react";
import AnimatedLogo from "@/components/AnimatedLogo";

interface PreReviewModalProps {
  onComplete: () => void;
}

export default function PreReviewModal({ onComplete }: PreReviewModalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Analyzing goals",
    "Organizing topics",
    "Personalizing learning style",
    "Creating your plan",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 800);
          return prev;
        }
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [onComplete, steps.length]);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-2xl card-shadow-lg p-10 max-w-md w-full mx-4 animate-slide-up">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6">
            <AnimatedLogo size={64} showLetter={false} />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            We're creating your personalized study plan
          </h2>
          
          <div className="w-full mt-8 space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-500 ${
                  index === currentStep
                    ? "bg-primary-50 border-2 border-primary-200"
                    : index < currentStep
                    ? "bg-green-50 border-2 border-green-200"
                    : "bg-gray-50 border-2 border-gray-200"
                }`}
              >
                {index < currentStep ? (
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                ) : index === currentStep ? (
                  <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0 animate-pulse">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-gray-300 flex-shrink-0" />
                )}
                <span
                  className={`font-medium ${
                    index === currentStep
                      ? "text-primary-700"
                      : index < currentStep
                      ? "text-green-700"
                      : "text-gray-400"
                  }`}
                >
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

