"use client";

import { Session } from "./types";
import { CheckCircle, ArrowRight } from "lucide-react";

interface VideoSessionProps {
  session: Session;
  onComplete: () => void;
  onNext: () => void;
  isCompleted?: boolean;
}

export default function VideoSession({ session, onComplete, onNext, isCompleted = false }: VideoSessionProps) {
  const videoContent = session.content.video;
  if (!videoContent) return null;

  const videoUrl = `https://www.youtube.com/embed/${videoContent.videoId}`;

  return (
    <div className="space-y-6">
      {/* Video Embed */}
      <div className="bg-white rounded-xl card-shadow p-4">
        <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-900">
          <iframe
            src={videoUrl}
            title={session.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>

      {/* AI-Generated Notes */}
      {videoContent.notes && videoContent.notes.length > 0 && (
        <div className="bg-white rounded-xl card-shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways</h2>
          <ul className="space-y-3">
            {videoContent.notes.map((note, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                <span className="text-gray-700 leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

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
