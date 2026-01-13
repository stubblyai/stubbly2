"use client";

import { useState } from "react";
import { BookOpen, X } from "lucide-react";
import GenerationProgressModal from "./GenerationProgressModal";

interface EmptyStateFlashcardsProps {
  onGenerate: (count: number) => void;
}

export default function EmptyStateFlashcards({ onGenerate }: EmptyStateFlashcardsProps) {
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [cardCount, setCardCount] = useState(20);

  const handleStartGeneration = () => {
    setShowConfigModal(false);
    setShowProgressModal(true);
  };

  const handleGenerationComplete = () => {
    setShowProgressModal(false);
    onGenerate(cardCount);
  };

  const handleGenerationError = () => {
    // Could implement retry logic here
    setShowProgressModal(false);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[500px] animate-fade-in" style={{ animation: "fadeIn 0.4s ease-in-out, slideUp 0.4s ease-out" }}>
        {/* Animation Placeholder */}
        <div className="w-32 h-32 mb-6 relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 animate-pulse"></div>
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary-200 to-primary-300 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="absolute inset-8 rounded-full bg-primary-300 flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-primary-600 animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
        </div>

        {/* Text */}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No flashcards yet</h3>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Create AI flashcards to help you memorize faster.
        </p>

        {/* Generate Button */}
        <button
          onClick={() => setShowConfigModal(true)}
          className="px-6 py-3 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-95"
        >
          Generate Flashcards
        </button>
      </div>

      {/* Configuration Modal */}
      {showConfigModal && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setShowConfigModal(false)}
        >
          <div 
            className="bg-white rounded-xl card-shadow-lg p-6 w-full max-w-md animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Generate Flashcards</h2>
              <button
                onClick={() => setShowConfigModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slider */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Number of cards: <span className="text-primary-500 font-semibold">{cardCount} cards</span>
              </label>
              <input
                type="range"
                min="5"
                max="50"
                value={cardCount}
                onChange={(e) => setCardCount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                style={{
                  background: `linear-gradient(to right, rgb(81, 13, 234) 0%, rgb(81, 13, 234) ${((cardCount - 5) / (50 - 5)) * 100}%, rgb(229, 231, 235) ${((cardCount - 5) / (50 - 5)) * 100}%, rgb(229, 231, 235) 100%)`
                }}
              />
              <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                <span>5</span>
                <span>50</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfigModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStartGeneration}
                className="flex-1 px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
              >
                Generate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generation Progress Modal */}
      <GenerationProgressModal
        isOpen={showProgressModal}
        contentType="flashcards"
        onComplete={handleGenerationComplete}
        onError={handleGenerationError}
      />
    </>
  );
}
