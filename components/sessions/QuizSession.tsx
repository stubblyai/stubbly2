"use client";

import { Session, SessionAttempt } from "./types";
import { CheckCircle, ArrowRight, X, Check, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface QuizSessionProps {
  session: Session;
  onComplete: () => void;
  onNext: () => void;
  isCompleted?: boolean;
}

// Helper functions for localStorage attempt management
const getAttemptsKey = (sessionId: string) => `quiz-attempts-${sessionId}`;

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

export default function QuizSession({ session, onComplete, onNext, isCompleted = false }: QuizSessionProps) {
  const { user } = useAuth();
  const questions = session.content.questions || [];
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set());
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [attempts, setAttempts] = useState<SessionAttempt[]>([]);
  const [currentScore, setCurrentScore] = useState<number | null>(null);

  // Load attempts on mount
  useEffect(() => {
    const loadedAttempts = loadAttempts(session.id);
    setAttempts(loadedAttempts);
  }, [session.id]);

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerSelect = (index: number) => {
    if (showExplanation || answeredQuestions.has(currentQuestionIndex)) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctIndex;
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
    }

    setAnsweredQuestions((prev) => new Set(prev).add(currentQuestionIndex));
    setShowExplanation(true);
  };

  const handleNextQuestion = async () => {
    if (isLastQuestion) {
      const score = Math.round((correctAnswers / questions.length) * 100);
      setCurrentScore(score);
      
      // Save attempt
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
      setQuizCompleted(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRetake = () => {
    // Retake uses same questions (as per requirements)
    // Reset quiz state
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnsweredQuestions(new Set());
    setCorrectAnswers(0);
    setQuizCompleted(false);
    setCurrentScore(null);
  };

  const lastAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;
  const bestAttempt = attempts.length > 0 
    ? attempts.reduce((best, current) => (current.score > best.score ? current : best), attempts[0])
    : null;
  const lastScore = currentScore !== null ? currentScore : (lastAttempt?.score ?? null);
  const hasMultipleAttempts = attempts.length > 1;

  if (quizCompleted) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl card-shadow p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-primary-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h2>
          <p className="text-3xl font-bold text-primary-500 mb-2">{lastScore}%</p>
          <p className="text-gray-600 mb-4">
            You got {correctAnswers} out of {questions.length} questions correct
          </p>
          
          {hasMultipleAttempts && bestAttempt && bestAttempt.score !== lastScore && (
            <p className="text-sm text-gray-500 mb-2">
              Best score: {bestAttempt.score}%
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 pt-4 flex-wrap">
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
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="bg-white rounded-xl card-shadow p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {correctAnswers} / {questions.length} correct
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-xl card-shadow p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{currentQuestion.question}</h2>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctIndex;
            const isWrong = isSelected && !isCorrect;
            const showFeedback = showExplanation && (isCorrect || isWrong);

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation || answeredQuestions.has(currentQuestionIndex)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  showFeedback
                    ? isCorrect
                      ? "border-green-500 bg-green-50"
                      : "border-red-500 bg-red-50"
                    : isSelected
                    ? "border-primary-500 bg-primary-50"
                    : "border-gray-200 hover:border-primary-300 hover:bg-gray-50"
                } ${showExplanation || answeredQuestions.has(currentQuestionIndex) ? "cursor-default" : "cursor-pointer"}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      showFeedback
                        ? isCorrect
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                        : isSelected
                        ? "bg-primary-500 text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {showFeedback ? (
                      isCorrect ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <X className="w-4 h-4" />
                      )
                    ) : (
                      <span className="text-xs font-medium">{String.fromCharCode(65 + index)}</span>
                    )}
                  </div>
                  <span className="flex-1 text-gray-900">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-100">
            <h3 className="font-semibold text-gray-900 mb-2">Explanation</h3>
            <p className="text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          {!showExplanation ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedAnswer !== null
                  ? "bg-primary-500 text-white hover:bg-primary-600"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-all"
            >
              {isLastQuestion ? "View Results" : "Next Question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
