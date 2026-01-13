"use client";

import { Session } from "./types";
import { CheckCircle, ArrowRight, MessageSquare } from "lucide-react";
import { useState } from "react";

interface SummarySessionProps {
  session: Session;
  onComplete: () => void;
  onNext: () => void;
  isCompleted?: boolean;
}

export default function SummarySession({ session, onComplete, onNext, isCompleted = false }: SummarySessionProps) {
  const summaryContent = session.content.summary;
  const [showAI, setShowAI] = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");

  if (!summaryContent) return null;

  return (
    <div className="space-y-6">
      {/* Summary Content */}
      <div className="bg-white rounded-xl card-shadow p-8">
        <div className="space-y-8">
          {summaryContent.sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
              <ul className="space-y-3">
                {section.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2.5 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed text-lg">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Ask AI Section */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <button
          onClick={() => setShowAI(!showAI)}
          className="flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium mb-4"
        >
          <MessageSquare className="w-5 h-5" />
          Ask AI about this lesson
        </button>

        {showAI && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <textarea
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder="Ask a question about this lesson..."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none mb-3"
              rows={3}
            />
            <button
              onClick={() => {
                // In production, this would send to AI API
                alert("AI feature coming soon!");
              }}
              className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              Ask Question
            </button>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 pt-4">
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
