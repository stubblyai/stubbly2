/**
 * AI-powered Session Content Generation
 * 
 * Generates content for different session types:
 * - Video: YouTube videoId + AI-generated notes
 * - Summary: Structured sections with bullet points
 * - Quiz: Questions with options, correctIndex, explanation
 * - Flashcards: Front/back cards
 */

import { callDeepSeekJSON } from "./client";

export interface VideoSessionContent {
  video: {
    provider: "youtube";
    videoId: string;
    notes: string[];
  };
}

export interface SummarySessionContent {
  summary: {
    sections: Array<{
      title: string;
      bullets: string[];
    }>;
  };
}

export interface QuizSessionContent {
  questions: Array<{
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface FlashcardsSessionContent {
  cards: Array<{
    front: string;
    back: string;
  }>;
}

export interface SessionGenerationContext {
  planTitle: string;
  planDescription?: string;
  topics: string[];
  sessionTitle: string;
  sessionDescription?: string;
  day: number;
  previousSessions?: Array<{
    title: string;
    type: string;
    day: number;
  }>;
}

/**
 * Generate video session content
 * Returns YouTube videoId and AI-generated notes
 */
export async function generateVideoSessionContent(
  context: SessionGenerationContext
): Promise<VideoSessionContent> {
  const systemPrompt = `You are an expert educational AI that finds relevant YouTube videos and creates study notes.

Return ONLY valid JSON in this exact format:
{
  "video": {
    "provider": "youtube",
    "videoId": "string (11-character YouTube video ID)",
    "notes": ["string", "string", ...]
  }
}

RULES:
1. Find a relevant YouTube video ID (11 characters) for the topic
2. Generate 5-10 comprehensive study notes based on the video content
3. Notes should be clear, educational, and actionable
4. If you don't know a specific video, use a well-known educational video ID for the topic`;

  const userPrompt = `Generate video session content for:
- Study Plan: ${context.planTitle}
${context.planDescription ? `- Description: ${context.planDescription}` : ""}
- Topics: ${context.topics.join(", ")}
- Session Title: ${context.sessionTitle}
${context.sessionDescription ? `- Session Description: ${context.sessionDescription}` : ""}
- Day: ${context.day}

Find a relevant YouTube video and create comprehensive study notes.`;

  try {
    const content = await callDeepSeekJSON<VideoSessionContent>([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ], {
      temperature: 0.7,
      max_tokens: 2000,
    });

    // Validate
    if (!content.video || !content.video.videoId || !Array.isArray(content.video.notes)) {
      throw new Error("AI returned invalid video session content");
    }

    return content;
  } catch (error: any) {
    console.error("Failed to generate video session:", error);
    throw new Error(`Failed to generate video session: ${error.message}`);
  }
}

/**
 * Generate summary session content
 */
export async function generateSummarySessionContent(
  context: SessionGenerationContext
): Promise<SummarySessionContent> {
  const systemPrompt = `You are an expert educational AI that creates structured study summaries.

Return ONLY valid JSON in this exact format:
{
  "summary": {
    "sections": [
      {
        "title": "string",
        "bullets": ["string", "string", ...]
      }
    ]
  }
}

RULES:
1. Create 3-6 sections with clear titles
2. Each section should have 3-7 bullet points
3. Bullets should be concise, educational, and actionable
4. Cover all key concepts for the topic`;

  const userPrompt = `Generate summary session content for:
- Study Plan: ${context.planTitle}
${context.planDescription ? `- Description: ${context.planDescription}` : ""}
- Topics: ${context.topics.join(", ")}
- Session Title: ${context.sessionTitle}
${context.sessionDescription ? `- Session Description: ${context.sessionDescription}` : ""}
- Day: ${context.day}

Create a comprehensive structured summary with sections and bullet points.`;

  try {
    const content = await callDeepSeekJSON<SummarySessionContent>([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ], {
      temperature: 0.7,
      max_tokens: 3000,
    });

    if (!content.summary || !Array.isArray(content.summary.sections)) {
      throw new Error("AI returned invalid summary session content");
    }

    return content;
  } catch (error: any) {
    console.error("Failed to generate summary session:", error);
    throw new Error(`Failed to generate summary session: ${error.message}`);
  }
}

/**
 * Generate quiz session content
 */
export async function generateQuizSessionContent(
  context: SessionGenerationContext,
  numQuestions: number = 15
): Promise<QuizSessionContent> {
  const systemPrompt = `You are an expert educational AI that creates quiz questions.

Return ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": number (0-3),
      "explanation": "string"
    }
  ]
}

RULES:
1. Create ${numQuestions} questions
2. Each question must have exactly 4 options
3. correctIndex must be 0, 1, 2, or 3
4. Questions should test understanding, not just memorization
5. Explanations should be clear and educational
6. Mix question types: conceptual, application, analysis`;

  const userPrompt = `Generate quiz session content for:
- Study Plan: ${context.planTitle}
${context.planDescription ? `- Description: ${context.planDescription}` : ""}
- Topics: ${context.topics.join(", ")}
- Session Title: ${context.sessionTitle}
${context.sessionDescription ? `- Session Description: ${context.sessionDescription}` : ""}
- Day: ${context.day}
${context.previousSessions ? `- Previous Sessions: ${context.previousSessions.map(s => `${s.day}: ${s.title}`).join(", ")}` : ""}

Create ${numQuestions} quiz questions that test understanding of the material.`;

  try {
    const content = await callDeepSeekJSON<QuizSessionContent>([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ], {
      temperature: 0.8,
      max_tokens: 3000,
    });

    if (!content.questions || !Array.isArray(content.questions)) {
      throw new Error("AI returned invalid quiz session content");
    }

    // Validate each question
    content.questions = content.questions.map((q, idx) => {
      if (!q.options || q.options.length !== 4) {
        throw new Error(`Question ${idx + 1} must have exactly 4 options`);
      }
      if (q.correctIndex < 0 || q.correctIndex > 3) {
        throw new Error(`Question ${idx + 1} has invalid correctIndex`);
      }
      return q;
    });

    return content;
  } catch (error: any) {
    console.error("Failed to generate quiz session:", error);
    throw new Error(`Failed to generate quiz session: ${error.message}`);
  }
}

/**
 * Generate flashcards session content
 */
export async function generateFlashcardsSessionContent(
  context: SessionGenerationContext,
  numCards: number = 15
): Promise<FlashcardsSessionContent> {
  const systemPrompt = `You are an expert educational AI that creates flashcards.

Return ONLY valid JSON in this exact format:
{
  "cards": [
    {
      "front": "string",
      "back": "string"
    }
  ]
}

RULES:
1. Create ${numCards} flashcards
2. Front should be a question, term, or concept
3. Back should be a clear, concise answer or definition
4. Cards should cover key concepts, definitions, and important facts
5. Make cards suitable for spaced repetition learning`;

  const userPrompt = `Generate flashcards session content for:
- Study Plan: ${context.planTitle}
${context.planDescription ? `- Description: ${context.planDescription}` : ""}
- Topics: ${context.topics.join(", ")}
- Session Title: ${context.sessionTitle}
${context.sessionDescription ? `- Session Description: ${context.sessionDescription}` : ""}
- Day: ${context.day}
${context.previousSessions ? `- Previous Sessions: ${context.previousSessions.map(s => `${s.day}: ${s.title}`).join(", ")}` : ""}

Create ${numCards} flashcards covering key concepts, definitions, and important facts.`;

  try {
    const content = await callDeepSeekJSON<FlashcardsSessionContent>([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ], {
      temperature: 0.7,
      max_tokens: 3000,
    });

    if (!content.cards || !Array.isArray(content.cards)) {
      throw new Error("AI returned invalid flashcards session content");
    }

    return content;
  } catch (error: any) {
    console.error("Failed to generate flashcards session:", error);
    throw new Error(`Failed to generate flashcards session: ${error.message}`);
  }
}
