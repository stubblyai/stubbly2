"use client";

import { Session, SessionAttempt } from "./types";
import { CheckCircle, ArrowRight, RotateCcw, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface FlashcardsSessionProps {
  session: Session;
  onComplete: () => void;
  onNext: () => void;
  isCompleted?: boolean;
}

// Helper functions for localStorage attempt management
const getAttemptsKey = (sessionId: string) => `flashcards-attempts-${sessionId}`;

const loadAttempts = (sessionId: string): SessionAttempt[] => {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(getAttemptsKey(sessionId));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveAttempt = (sessionId: string, attempt: SessionAttempt) => {
  if (typeof window === "undefined") return;
  try {
    const attempts = loadAttempts(sessionId);
    attempts.push(attempt);
    localStorage.setItem(getAttemptsKey(sessionId), JSON.stringify(attempts));
  } catch (error) {
    console.error("Failed to save attempt:", error);
  }
};

export default function FlashcardsSession({ session, onComplete, onNext, isCompleted = false }: FlashcardsSessionProps) {
  const { user } = useAuth();
  const cards = session.content.cards || [];
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [weakCards, setWeakCards] = useState<number[]>([]);
  const [completedCards, setCompletedCards] = useState<Set<number>>(new Set());
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [reviewCards, setReviewCards] = useState<number[]>([]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [attempts, setAttempts] = useState<SessionAttempt[]>([]);
  const [currentScore, setCurrentScore] = useState<number | null>(null);

  // Load attempts on mount
  useEffect(() => {
    const loadedAttempts = loadAttempts(session.id);
    setAttempts(loadedAttempts);
  }, [session.id]);

  // Initialize review cards when entering review mode
  useEffect(() => {
    if (isReviewMode && weakCards.length > 0) {
      setReviewCards([...weakCards]);
      setReviewIndex(0);
      setIsFlipped(false);
    }
  }, [isReviewMode, weakCards]);

  const currentCards = isReviewMode ? reviewCards : Array.from({ length: cards.length }, (_, i) => i);
  const activeIndex = isReviewMode ? reviewIndex : currentCardIndex;
  const currentCard = cards[currentCards[activeIndex]];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleCardKnown = () => {
    const cardNumber = currentCards[activeIndex];
    setCompletedCards((prev) => new Set(prev).add(cardNumber));
    moveToNext();
  };

  const handleCardUnknown = () => {
    const cardNumber = currentCards[activeIndex];
    setWeakCards((prev) => (prev.includes(cardNumber) ? prev : [...prev, cardNumber]));
    moveToNext();
  };

  const moveToNext = async () => {
    setIsFlipped(false);

    if (isReviewMode) {
      if (reviewIndex < reviewCards.length - 1) {
        setReviewIndex((prev) => prev + 1);
      } else {
        // Review complete
        setIsReviewMode(false);
        setReviewCards([]);
        if (completedCards.size === cards.length) {
          // All cards completed - save attempt
          const score = Math.round((completedCards.size / cards.length) * 100);
          setCurrentScore(score);
          
          const attempt: SessionAttempt = {
            attemptId: `attempt-${Date.now()}`,
            score,
            completedAt: new Date().toISOString(),
          };
          
          // Save attempt to Supabase via API
          if (user) {
            try {
              await fetch(`/api/sessions/${session.id}/attempts`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId: user.id,
                  answers: {},
                  score,
                }),
              });
            } catch (error) {
              console.error("Failed to save attempt to Supabase:", error);
            }
          }
          
          saveAttempt(session.id, attempt);
          const updatedAttempts = [...attempts, attempt];
          setAttempts(updatedAttempts);
        }
      }
    } else {
      if (currentCardIndex < cards.length - 1) {
        setCurrentCardIndex((prev) => prev + 1);
      } else {
        // All cards seen, enter review mode if there are weak cards
        if (weakCards.length > 0) {
          setIsReviewMode(true);
        } else {
          // All cards completed without review - save attempt
          const score = Math.round((completedCards.size / cards.length) * 100);
          setCurrentScore(score);
          
          const attempt: SessionAttempt = {
            attemptId: `attempt-${Date.now()}`,
            score,
            completedAt: new Date().toISOString(),
          };
          
          // Save attempt to Supabase via API
          if (user) {
            try {
              await fetch(`/api/sessions/${session.id}/attempts`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId: user.id,
                  answers: {},
                  score,
                }),
              });
            } catch (error) {
              console.error("Failed to save attempt to Supabase:", error);
            }
          }
          
          saveAttempt(session.id, attempt);
          const updatedAttempts = [...attempts, attempt];
          setAttempts(updatedAttempts);
        }
      }
    }
  };

  const handleRetake = () => {
    // Retake uses same cards (as per requirements)
    // Reset flashcard state
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setWeakCards([]);
    setCompletedCards(new Set());
    setIsReviewMode(false);
    setReviewCards([]);
    setReviewIndex(0);
    setCurrentScore(null);
  };

  const allCardsCompleted = completedCards.size === cards.length && !isReviewMode;
  const showCompletionButtons = isFlipped;
  
  const lastAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
  const bestAttempt = attempts.length > 0 
    ? attempts.reduce((best, current) => (current.score > best.score ? current : best), attempts[0])
    : null;
  const lastScore = currentScore !== null ? currentScore : (lastAttempt?.score ?? null);
  const hasMultipleAttempts = attempts.length > 1;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="bg-white rounded-xl card-shadow p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            {isReviewMode
              ? `Review: ${reviewIndex + 1} of ${reviewCards.length}`
              : `Card ${currentCardIndex + 1} of ${cards.length}`}
          </span>
          <span className="text-sm text-gray-500">
            {completedCards.size} / {cards.length} mastered
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{
              width: isReviewMode
                ? `${((reviewIndex + 1) / reviewCards.length) * 100}%`
                : `${((currentCardIndex + 1) / cards.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Flashcard */}
      {!allCardsCompleted && currentCard && (
        <div className="bg-white rounded-xl card-shadow p-8 min-h-[400px] flex flex-col">
          <div
            onClick={handleFlip}
            className="flex-1 flex items-center justify-center cursor-pointer"
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative w-full max-w-2xl h-64 transition-transform duration-500"
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front */}
              <div
                className="absolute inset-0 rounded-xl border-2 border-gray-200 p-8 flex items-center justify-center bg-white"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(0deg)",
                }}
              >
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">Question</p>
                  <p className="text-2xl font-semibold text-gray-900">{currentCard.front}</p>
                  <p className="text-sm text-gray-400 mt-4">Click to flip</p>
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 rounded-xl border-2 border-primary-200 p-8 flex items-center justify-center bg-primary-50"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="text-center">
                  <p className="text-sm text-primary-600 mb-2">Answer</p>
                  <p className="text-xl text-gray-900 leading-relaxed">{currentCard.back}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {showCompletionButtons && (
            <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={handleCardKnown}
                className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all active:scale-[0.98]"
              >
                <Check className="w-5 h-5" />
                I knew this
              </button>
              <button
                onClick={handleCardUnknown}
                className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all active:scale-[0.98]"
              >
                <X className="w-5 h-5" />
                I didn't know this
              </button>
            </div>
          )}

          {!isFlipped && (
            <div className="mt-6 text-center">
              <button
                onClick={handleFlip}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors mx-auto"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="text-sm">Flip card</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Completion Screen */}
      {allCardsCompleted && (
        <div className="bg-white rounded-xl card-shadow p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-primary-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">All Cards Mastered!</h2>
          {lastScore !== null && (
            <>
              <p className="text-3xl font-bold text-primary-500 mb-2">{lastScore}%</p>
              <p className="text-gray-600 mb-2">
                You mastered {completedCards.size} out of {cards.length} cards
              </p>
            </>
          )}
          {lastScore === null && (
            <p className="text-gray-600 mb-4">Great job! You've completed all flashcards in this session.</p>
          )}
          
          {hasMultipleAttempts && bestAttempt && bestAttempt.score !== lastScore && (
            <p className="text-sm text-gray-500 mb-4">
              Best score: {bestAttempt.score}%
            </p>
          )}

          <div className="flex items-center justify-center gap-4 flex-wrap">
            {isCompleted ? (
              <button
                disabled
                className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg font-medium cursor-not-allowed opacity-75"
              >
                <CheckCircle className="w-5 h-5" />
                Completed ✓
              </button>
            ) : (
              <button
                onClick={onComplete}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg font-medium hover:shadow-md transition-all active:scale-[0.98]"
              >
                <CheckCircle className="w-5 h-5" />
                Mark as Completed
              </button>
            )}
            <button
              onClick={handleRetake}
              disabled={regenerating}
              className={`flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all active:scale-[0.98] ${
                regenerating ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <RotateCcw className={`w-5 h-5 ${regenerating ? "animate-spin" : ""}`} />
              {regenerating ? "Generating..." : "Retake"}
            </button>
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all active:scale-[0.98]"
            >
              Next Session
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
