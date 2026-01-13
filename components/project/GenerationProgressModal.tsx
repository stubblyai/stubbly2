"use client";

import { useState, useEffect, useRef } from "react";
import { Scan, Brain, BookOpen, List, CheckCircle2, Sparkles, Loader2, AlertCircle } from "lucide-react";

type ContentType = "flashcards" | "quiz";

interface GenerationProgressModalProps {
  isOpen: boolean;
  contentType: ContentType;
  onComplete: () => void;
  onError?: () => void;
}

type StepStatus = "pending" | "active" | "completed" | "error";

interface Step {
  id: string;
  label: string;
  icon: any;
  status: StepStatus;
}

export default function GenerationProgressModal({
  isOpen,
  contentType,
  onComplete,
  onError,
}: GenerationProgressModalProps) {
  // Single source of truth for steps - NEVER derived from props, NEVER recreated during generation
  const [steps, setSteps] = useState<Step[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Use refs to track state - NEVER reset during generation
  const prevIsOpenRef = useRef<boolean>(false);
  const processingStartedRef = useRef<boolean>(false);
  const initializedContentTypeRef = useRef<ContentType | null>(null);
  const currentStepTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Single function to move to next step - finds current active, marks it completed, sets next to active
  // Returns callback to schedule next step completion if there's an active step
  const moveToNextStep = (onComplete?: (hasActiveStep: boolean, allCompleted: boolean) => void) => {
    setSteps((prev) => {
      // Find the current active step
      const activeIndex = prev.findIndex(step => step.status === "active");
      
      if (activeIndex === -1) {
        // No active step found - check if all completed
        const allCompleted = prev.every(step => step.status === "completed");
        if (onComplete) {
          onComplete(false, allCompleted);
        }
        // All steps completed or error state
        console.log("[MOVE] No active step found, all steps:", prev.map(s => ({ id: s.id, status: s.status })));
        return prev;
      }

      // Find next pending step
      const nextPendingIndex = prev.findIndex((step, idx) => idx > activeIndex && step.status === "pending");
      
      // Mark current active step as completed, set next step to active
      const updated = prev.map((step, idx) => {
        if (idx === activeIndex) {
          // Mark current active step as completed
          return { ...step, status: "completed" as StepStatus };
        } else if (idx === nextPendingIndex) {
          // Set next pending step to active
          return { ...step, status: "active" as StepStatus };
        }
        // Preserve all other steps (completed stays completed, pending stays pending)
        return step;
      });

      const hasActiveStep = updated.some(step => step.status === "active");
      const allCompleted = updated.every(step => step.status === "completed");
      
      console.log("[MOVE] Moved from step:", activeIndex, "to step:", nextPendingIndex, "All steps:", updated.map(s => ({ id: s.id, status: s.status })));
      
      if (onComplete) {
        onComplete(hasActiveStep, allCompleted);
      }
      
      return updated;
    });
  };

  // Only reset when modal FIRST opens (not on every render)
  // This is the ONLY place where steps are initialized
  useEffect(() => {
    const wasOpen = prevIsOpenRef.current;
    const justOpened = isOpen && !wasOpen;
    const justClosed = !isOpen && wasOpen;
    
    // Only initialize when transitioning from closed to open (modal just opened)
    // OR if contentType changed while modal is already open (shouldn't happen, but handle gracefully)
    const contentTypeChanged = initializedContentTypeRef.current !== null && initializedContentTypeRef.current !== contentType;
    const needsInit = justOpened || (isOpen && contentTypeChanged);

    // CRITICAL: Only initialize when modal opens, never during generation
    if (needsInit) {
      // Initialize steps ONLY on first open - update label/icon based on contentType
      // NEVER reset steps during generation - only on modal open
      const initialSteps: Step[] = [
        {
          id: "analyzing",
          label: "Analyzing study material",
          icon: Scan,
          status: "pending",
        },
        {
          id: "understanding",
          label: "Understanding key concepts",
          icon: Brain,
          status: "pending",
        },
        {
          id: "generating",
          label: contentType === "flashcards" ? "Generating flashcards" : "Generating quiz questions",
          icon: contentType === "flashcards" ? BookOpen : List,
          status: "pending",
        },
        {
          id: "finalizing",
          label: "Finalizing",
          icon: Sparkles,
          status: "pending",
        },
      ];
      console.log("[INIT] Initializing steps:", initialSteps.map(s => ({ id: s.id, status: s.status })));
      setSteps(initialSteps);
      setIsComplete(false);
      setHasError(false);
      initializedContentTypeRef.current = contentType;
      processingStartedRef.current = false;
      prevIsOpenRef.current = true;
    } else if (justClosed) {
      // Modal just closed - reset flags only (steps will be reset on next open)
      initializedContentTypeRef.current = null;
      processingStartedRef.current = false;
      prevIsOpenRef.current = false;
      // Don't clear steps here - they'll be reset on next open via needsInit above
    } else if (isOpen) {
      // Modal stays open - update ref, preserve ALL state (DO NOT RESET STEPS)
      prevIsOpenRef.current = true;
      // CRITICAL: Do NOT reset steps here - they must persist through generation
    } else {
      // Modal stays closed - update ref
      prevIsOpenRef.current = false;
    }
  }, [isOpen, contentType]); // DO NOT include steps.length - it would cause resets

  // Step processing effect - only start once when modal opens and is initialized
  useEffect(() => {
    // Only start if:
    // 1. Modal is open
    // 2. Not complete
    // 3. No error
    // 4. Steps have been initialized (contentType ref is set)
    // 5. Processing hasn't started yet
    if (!isOpen || isComplete || hasError || initializedContentTypeRef.current === null || processingStartedRef.current) {
      return;
    }

    // Mark that processing has started - prevents re-running
    processingStartedRef.current = true;
    console.log("[PROCESS] Starting generation process, contentType:", initializedContentTypeRef.current);

    let isCancelled = false;

    // Start first step - find first pending and set it to active
    const startFirstStep = () => {
      if (isCancelled) return;
      
      setSteps((prev) => {
        // Find first pending step
        const firstPendingIndex = prev.findIndex(step => step.status === "pending");
        
        if (firstPendingIndex === -1) {
          // No pending steps - check if all are completed
          const allCompleted = prev.every(step => step.status === "completed");
          if (allCompleted) {
            setIsComplete(true);
          }
          return prev;
        }

        // Set first pending step to active
        const updated = prev.map((step, idx) => 
          idx === firstPendingIndex ? { ...step, status: "active" as StepStatus } : step
        );
        console.log("[PROCESS] Starting first step:", firstPendingIndex, "All steps:", updated.map(s => ({ id: s.id, status: s.status })));
        
        // Schedule step completion after delay
        currentStepTimeoutRef.current = setTimeout(() => {
          if (!isCancelled) {
            completeCurrentStepAndMoveToNext();
          }
        }, 1500 + Math.random() * 500);
        
        return updated;
      });
    };

    // Complete current active step and move to next using moveToNextStep function
    const completeCurrentStepAndMoveToNext = () => {
      if (isCancelled) return;

      // Use moveToNextStep function to mark current as completed and set next to active
      moveToNextStep((hasActiveStep, allCompleted) => {
        if (allCompleted) {
          // All steps completed
          setIsComplete(true);
        } else if (hasActiveStep) {
          // Schedule completion of the new active step
          currentStepTimeoutRef.current = setTimeout(() => {
            if (!isCancelled) {
              completeCurrentStepAndMoveToNext();
            }
          }, 1500 + Math.random() * 500);
        }
      });
    };

    // Small delay before starting first step
    const startTimeout = setTimeout(() => {
      if (!isCancelled) {
        startFirstStep();
      }
    }, 300);

    return () => {
      isCancelled = true;
      clearTimeout(startTimeout);
      if (currentStepTimeoutRef.current) {
        clearTimeout(currentStepTimeoutRef.current);
      }
      // Reset processing flag when effect cleans up
      processingStartedRef.current = false;
    };
  }, [isOpen, isComplete, hasError]); // DO NOT include steps.length - it would cause re-initialization

  const handleStart = () => {
    onComplete();
  };

  const handleRetry = () => {
    // Reset and restart - only on explicit retry
    console.log("[RETRY] Resetting all steps");
    const resetSteps: Step[] = [
      {
        id: "analyzing",
        label: "Analyzing study material",
        icon: Scan,
        status: "pending",
      },
      {
        id: "understanding",
        label: "Understanding key concepts",
        icon: Brain,
        status: "pending",
      },
      {
        id: "generating",
        label: contentType === "flashcards" ? "Generating flashcards" : "Generating quiz questions",
        icon: contentType === "flashcards" ? BookOpen : List,
        status: "pending",
      },
      {
        id: "finalizing",
        label: "Finalizing",
        icon: Sparkles,
        status: "pending",
      },
    ];
    setSteps(resetSteps);
    setIsComplete(false);
    setHasError(false);
    initializedContentTypeRef.current = null; // Reset so initialization can run again
    processingStartedRef.current = false; // Reset processing flag
  };

  if (!isOpen) return null;

  // Modal is non-dismissible during generation (not complete and no error)
  const isNonDismissible = !isComplete && !hasError;

  return (
    <div 
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
      onClick={isNonDismissible ? (e) => e.stopPropagation() : undefined}
    >
      <div 
        className="bg-white rounded-xl card-shadow-lg p-8 w-full max-w-md animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {hasError ? (
          /* Error State */
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-500 mb-6">Please try again.</p>
            <button
              onClick={handleRetry}
              className="px-6 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
            >
              Retry
            </button>
          </div>
        ) : isComplete ? (
          /* Success State */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 animate-scale-in">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {contentType === "flashcards" ? "Flashcards are ready!" : "Quiz is ready!"}
            </h2>
            <p className="text-gray-500 mb-6">
              {contentType === "flashcards"
                ? "Your flashcards have been generated successfully."
                : "Your quiz has been generated successfully."}
            </p>
            <button
              onClick={handleStart}
              className="px-6 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
            >
              {contentType === "flashcards" ? "Start studying" : "Start quiz"}
            </button>
          </div>
        ) : (
          /* Progress State */
          <>
            <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Generating {contentType === "flashcards" ? "Flashcards" : "Quiz"}
            </h2>

            <div className="space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                // CRITICAL: Status is determined ONLY from step.status, NEVER derived from index or currentStep
                // Steps can only move forward: pending → active → completed (never backward)
                // Only ONE step is active at any time - determined by step.status === "active"
                const isActive = step.status === "active";
                const isCompleted = step.status === "completed";
                const isPending = step.status === "pending";
                
                // Debug log to catch any unexpected resets or multiple active steps
                if (isActive) {
                  const activeCount = steps.filter(s => s.status === "active").length;
                  if (activeCount > 1) {
                    console.warn("[RENDER] WARNING: Multiple active steps detected! All steps:", steps.map(s => ({ id: s.id, status: s.status })));
                  }
                }

                return (
                  <div
                    key={step.id}
                    className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-primary-50 border-2 border-primary-500"
                        : isCompleted
                        ? "bg-green-50 border-2 border-green-200"
                        : "bg-gray-50 border-2 border-transparent opacity-60"
                    }`}
                    style={{
                      animation:
                        isActive
                          ? "fadeIn 0.3s ease-in-out, slideUp 0.3s ease-out"
                          : undefined,
                    }}
                  >
                    {/* Icon */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        isActive
                          ? "bg-primary-500 text-white"
                          : isCompleted
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      {isActive ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : isCompleted ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>

                    {/* Label */}
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium transition-colors ${
                          isActive
                            ? "text-primary-700"
                            : isCompleted
                            ? "text-green-700"
                            : "text-gray-500"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>

                    {/* Status Indicator - Only show for active step */}
                    {isActive && (
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
                        <div
                          className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
