/**
 * AI-powered Study Plan Generation
 * 
 * Generates a complete study plan structure with daily sessions
 * based on user inputs (exam date, duration, topics, etc.)
 */

import { callDeepSeekJSON } from "./client";

export interface StudyPlanInput {
  examDate?: string; // ISO date string
  studyDurationWeeks: number;
  weeklyHours: number; // minutes per day
  subjects: string[];
  learningPreferences?: {
    video?: boolean;
    summary?: boolean;
    quiz?: boolean;
    flashcards?: boolean;
  };
  extractedMaterials?: string; // Extracted text from PDFs/images
}

export interface GeneratedSession {
  dayIndex: number; // 1-indexed
  sessionType: "video" | "summary" | "quiz" | "flashcards";
  title: string;
  description?: string;
}

export interface GeneratedStudyPlan {
  title: string;
  description: string;
  totalDays: number;
  sessions: GeneratedSession[];
  subject: string;
}

// Session type rotation pattern (as specified)
const SESSION_TYPES: ("video" | "summary" | "quiz" | "flashcards")[] = [
  "video",
  "quiz",
  "flashcards",
  "summary",
];

/**
 * Generate a complete study plan structure using AI
 * Returns structure only - content is generated on-demand
 */
export async function generateStudyPlan(input: StudyPlanInput): Promise<GeneratedStudyPlan> {
  const totalDays = input.studyDurationWeeks * 7;
  const dailyMinutes = input.weeklyHours;

  // Calculate session type rotation (deterministic)
  const sessions: GeneratedSession[] = [];
  const enabledTypes: ("video" | "summary" | "quiz" | "flashcards")[] = [];
  
  // Filter by learning preferences
  if (input.learningPreferences) {
    if (input.learningPreferences.video) enabledTypes.push("video");
    if (input.learningPreferences.summary) enabledTypes.push("summary");
    if (input.learningPreferences.quiz) enabledTypes.push("quiz");
    if (input.learningPreferences.flashcards) enabledTypes.push("flashcards");
  }
  
  // If no preferences, use all types
  const typesToUse = enabledTypes.length > 0 ? enabledTypes : SESSION_TYPES;

  for (let day = 1; day <= totalDays; day++) {
    const typeIndex = (day - 1) % typesToUse.length;
    const sessionType = typesToUse[typeIndex];
    
    sessions.push({
      dayIndex: day,
      sessionType: sessionType,
      title: `Day ${day} - ${sessionType.charAt(0).toUpperCase() + sessionType.slice(1)} Session`,
    });
  }

  // Use AI to generate better titles and descriptions
  const systemPrompt = `You are an expert educational AI that creates personalized study plan structures.

Return ONLY valid JSON in this exact format:
{
  "title": "string",
  "description": "string",
  "subject": "string",
  "sessions": [
    {
      "dayIndex": number (1-indexed),
      "sessionType": "video" | "summary" | "quiz" | "flashcards",
      "title": "string (specific, educational)",
      "description": "string (optional)"
    }
  ]
}

RULES:
1. Create specific, educational titles for each session
2. Titles should reflect the subject and day number
3. Descriptions are optional but helpful
4. Subject should be a single subject name
5. Do NOT change dayIndex or sessionType - use them as provided`;

  const userPrompt = `Create a study plan structure:
- Subjects: ${input.subjects.join(", ")}
- Total Days: ${totalDays}
- Daily Minutes: ${dailyMinutes}
- Exam Date: ${input.examDate || "Not specified"}
${input.extractedMaterials ? `- Extracted Materials Preview: ${input.extractedMaterials.substring(0, 500)}...` : ""}

Generate titles for ${totalDays} sessions. Each session has a type already assigned:
${sessions.map(s => `Day ${s.dayIndex}: ${s.sessionType}`).join("\n")}

Make titles specific to the subjects and educational.`;

  try {
    const aiPlan = await callDeepSeekJSON<{
      title: string;
      description: string;
      subject: string;
      sessions: Array<{
        dayIndex: number;
        sessionType: string;
        title: string;
        description?: string;
      }>;
    }>([
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ], {
      temperature: 0.7,
      max_tokens: 4000,
    });

    // Merge AI-generated titles with our structure (preserve dayIndex and sessionType)
    const mergedSessions = sessions.map((session) => {
      const aiSession = aiPlan.sessions.find(s => s.dayIndex === session.dayIndex && s.sessionType === session.sessionType);
      return {
        ...session,
        title: aiSession?.title || session.title,
        description: aiSession?.description,
      };
    });

    return {
      title: aiPlan.title || `${input.subjects[0]} Study Plan`,
      description: aiPlan.description || `A ${totalDays}-day study plan for ${input.subjects.join(", ")}`,
      subject: aiPlan.subject || input.subjects[0],
      totalDays,
      sessions: mergedSessions,
    };
  } catch (error: any) {
    console.error("Failed to generate study plan:", error);
    // Fallback to basic structure
    return {
      title: `${input.subjects[0]} Study Plan`,
      description: `A ${totalDays}-day study plan`,
      subject: input.subjects[0],
      totalDays,
      sessions,
    };
  }
}
