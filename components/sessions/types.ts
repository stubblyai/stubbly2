export type SessionType = "video" | "quiz" | "flashcards" | "summary";
export type SessionStatus = "locked" | "available" | "completed";

export interface SessionAttempt {
  attemptId: string;
  score: number;
  completedAt: string; // ISO date string
}

export interface Session {
  id: string;
  planId: string;
  day: number;
  type: SessionType;
  title: string;
  description?: string;
  content: SessionContent;
  status: SessionStatus;
}

export interface SessionContent {
  video?: {
    provider: "youtube";
    videoId: string;
    notes?: string[];
  };
  summary?: {
    sections: Array<{
      title: string;
      bullets: string[];
    }>;
  };
  questions?: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
  cards?: Array<{
    front: string;
    back: string;
  }>;
}
