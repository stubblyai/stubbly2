"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import EmptyStateQuiz from "../EmptyStateQuiz";

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

// Dummy quiz data generator
const generateQuizQuestions = (count: number): QuizQuestion[] => {
  const questions: QuizQuestion[] = [
    {
      id: 1,
      question: "How can an Observer gain access to the platform?",
      options: ["Exam date", "Study duration", "Weekly hours", "Custom goal"],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Paris", "Madrid"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Which planet is known as the Red Planet?",
      options: ["Jupiter", "Mars", "Venus", "Saturn"],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "What is the largest ocean?",
      options: ["Atlantic", "Indian", "Arctic", "Pacific"],
      correctAnswer: 3,
    },
  ];

  // Generate additional questions if needed
  for (let i = questions.length + 1; i <= count; i++) {
    questions.push({
      id: i,
      question: `Sample question ${i}?`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: Math.floor(Math.random() * 4),
    });
  }

  return questions.slice(0, count);
};

export default function MultipleChoiceTab() {
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleGenerateQuiz = (count: number) => {
    const newQuestions = generateQuizQuestions(count);
    setQuizQuestions(newQuestions);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setUserAnswers({});
    setShowResults(false);
  };

  // Show empty state if no questions
  if (quizQuestions.length === 0) {
    return <EmptyStateQuiz onGenerate={handleGenerateQuiz} />;
  }

  const question = quizQuestions[currentQuestion];
  const totalQuestions = quizQuestions.length;

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    const newAnswers = { ...userAnswers, [question.id]: selectedAnswer };
    setUserAnswers(newAnswers);

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResults(true);
    }
  };

  const handleExplainMore = () => {
    // This would send to AI chat - placeholder for now
    console.log("Explain more for question:", question.id);
  };

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: totalQuestions, percentage: Math.round((correct / totalQuestions) * 100) };
  };

  if (showResults) {
    const score = calculateScore();

    return (
      <div className="space-y-6">
        {/* Score Summary */}
        <div className="bg-white rounded-xl card-shadow p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🏆</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your Score: {score.correct}/{score.total}
          </h2>
          <p className="text-gray-500">You got {score.percentage}% correct!</p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => {
                setShowResults(false);
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setUserAnswers({});
              }}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Back to Quiz Dashboard
            </button>
            <button
              onClick={() => {
                setShowResults(false);
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setUserAnswers({});
              }}
              className="px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        </div>

        {/* Question Results */}
        <div className="space-y-4">
          {quizQuestions.map((q) => {
            const userAnswer = userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;

            return (
              <div key={q.id} className="bg-white rounded-xl card-shadow p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {isCorrect ? (
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                        <XCircle className="w-5 h-5 text-red-600" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-1">{q.question}</p>
                      <p className="text-xs text-gray-500">Question {q.id}</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      isCorrect
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {isCorrect ? "Correct" : "Incorrect"}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className={`text-sm ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                    Your answer: {q.options[userAnswer]}
                  </p>
                  {!isCorrect && (
                    <>
                      <p className="text-sm text-gray-500">
                        Correct answer: {q.options[q.correctAnswer]}
                      </p>
                      <button
                        onClick={handleExplainMore}
                        className="text-primary-500 text-sm font-medium hover:underline flex items-center gap-1 mt-2"
                      >
                        <HelpCircle className="w-4 h-4" />
                        Explain more
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl card-shadow p-8">
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-4">
            Question {currentQuestion + 1} of {totalQuestions}
          </p>
          <h2 className="text-xl font-bold text-gray-900 mb-6">{question.question}</h2>
        </div>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <label
              key={index}
              className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedAnswer === index
                  ? "border-primary-500 bg-primary-50"
                  : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
              }`}
            >
              <input
                type="radio"
                name="answer"
                value={index}
                checked={selectedAnswer === index}
                onChange={() => setSelectedAnswer(index)}
                className="w-4 h-4 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-gray-900">{option}</span>
            </label>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handleExplainMore}
            className="flex items-center gap-2 px-4 py-2 border border-primary-500 text-primary-500 rounded-lg text-sm font-medium hover:bg-primary-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Explain More
          </button>
          <button
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            className="px-6 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

