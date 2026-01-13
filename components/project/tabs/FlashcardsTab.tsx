"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Check } from "lucide-react";
import EmptyStateFlashcards from "../EmptyStateFlashcards";

interface Flashcard {
  id: number;
  topic: string;
  question: string;
  answer: string;
}

// Dummy flashcard data generator
const generateFlashcards = (count: number, topic: string = "Marketing"): Flashcard[] => {
  const flashcards: Flashcard[] = [
    { id: 1, topic, question: "What is the primary goal of marketing?", answer: "The primary goal of marketing is to create value for customers and build strong relationships to capture value in return." },
    { id: 2, topic, question: "What are the 4 Ps of marketing?", answer: "The 4 Ps are Product, Price, Place, and Promotion - the key elements of a marketing strategy." },
    { id: 3, topic, question: "What is market segmentation?", answer: "Market segmentation is the process of dividing a market into distinct groups of buyers with different needs, characteristics, or behaviors." },
  ];

  // Generate additional cards if needed
  for (let i = flashcards.length + 1; i <= count; i++) {
    flashcards.push({
      id: i,
      topic,
      question: `What is a key concept in ${topic.toLowerCase()} strategy ${i}?`,
      answer: `This is a detailed explanation for flashcard ${i} covering important ${topic.toLowerCase()} concepts and strategies.`,
    });
  }

  return flashcards.slice(0, count);
};

export default function FlashcardsTab() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleGenerateFlashcards = (count: number) => {
    const newFlashcards = generateFlashcards(count);
    setFlashcards(newFlashcards);
    setCurrentCard(0);
    setIsFlipped(false);
  };

  // Show empty state if no flashcards
  if (flashcards.length === 0) {
    return <EmptyStateFlashcards onGenerate={handleGenerateFlashcards} />;
  }

  const totalCards = flashcards.length;
  const progress = Math.round(((currentCard + 1) / totalCards) * 100);
  const card = flashcards[currentCard];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handlePrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setIsFlipped(false);
    }
  };

  const handleNext = () => {
    if (currentCard < totalCards - 1) {
      setCurrentCard(currentCard + 1);
      setIsFlipped(false);
    }
  };

  const handleDontKnow = () => {
    // Mark as don't know - placeholder
    handleNext();
  };

  const handleKnowIt = () => {
    // Mark as known - placeholder
    handleNext();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{card.topic}</h2>
        <p className="text-gray-500">{totalCards} cards • 0 reviewed</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Card {currentCard + 1} of {totalCards}</span>
          <span className="text-sm text-gray-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 3D Flashcard Container */}
      <div className="mb-8" style={{ perspective: "1000px" }}>
        <div
          onClick={handleFlip}
          className="relative w-full min-h-[400px] cursor-pointer"
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 0.35s ease-in-out",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* Front Side - Question */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white rounded-xl card-shadow p-12 flex items-center justify-center backface-hidden"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div className="text-center max-w-2xl">
              <div className="text-primary-600 font-bold text-sm uppercase mb-4">QUESTION</div>
              <p className="text-xl text-gray-900">{card.question}</p>
            </div>
          </div>

          {/* Back Side - Answer */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl card-shadow p-12 flex items-center justify-center backface-hidden"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="text-center max-w-2xl">
              <div className="text-primary-600 font-bold text-sm uppercase mb-4">ANSWER</div>
              <p className="text-xl text-gray-900">{card.answer}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handlePrevious}
          disabled={currentCard === 0}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          onClick={handleDontKnow}
          className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
        >
          <X className="w-4 h-4" />
          Don't Know
        </button>
        <button
          onClick={handleKnowIt}
          className="flex items-center gap-2 px-6 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
        >
          Know It
          <Check className="w-4 h-4" />
        </button>
        <button
          onClick={handleNext}
          disabled={currentCard === totalCards - 1}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

