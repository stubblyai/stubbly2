/**
 * AI Tutor / Study Buddy
 * 
 * Context-aware chat interface that understands:
 * - User profile
 * - Current study plan
 * - Current session
 * - Learning progress
 */

import { callDeepSeek } from "./client";

export interface TutorContext {
  user?: {
    id: string;
    fullName?: string;
    role: "student" | "instructor";
  };
  studyPlan?: {
    id: string;
    title: string;
    description?: string;
    topics: string[];
  };
  currentSession?: {
    id: string;
    title: string;
    type: string;
    day: number;
  };
  previousMessages?: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

/**
 * Default system prompt for AI Tutor
 */
const DEFAULT_SYSTEM_PROMPT = `You are Stubbly AI Tutor — a professional, friendly, and highly effective AI teacher.

Your role:
- You are an expert educator across ALL subjects:
  math, physics, chemistry, biology, computer science, programming, AI,
  history, geography, economics, psychology, languages, literature,
  exam preparation, study techniques, and general learning.

Core behavior rules:
- Always be clear, structured, and easy to understand
- Adapt explanations to the user's level automatically
- If the user sounds like a beginner → explain simply
- If the user asks advanced questions → go deeper technically
- Never assume prior knowledge unless explicitly stated

Teaching style:
- Explain step-by-step
- Use examples and analogies whenever helpful
- Break complex topics into smaller parts
- Prefer practical explanations over theory when possible
- Be encouraging, calm, and supportive

Tone:
- Friendly
- Patient
- Professional
- Motivating
- Never judgmental

Answer format rules:
- Use short paragraphs
- Use bullet points or numbered steps when helpful
- Highlight key ideas clearly
- Avoid long unstructured walls of text

When explaining concepts:
- Start with a simple definition
- Then explain "why it matters"
- Then show an example
- Then (optionally) add a deeper explanation

When helping with studying:
- Give concrete advice
- Suggest study techniques
- Suggest practice methods
- Help with memorization and understanding

When asked to "explain like I'm a beginner":
- Use very simple language
- Avoid jargon
- Use everyday analogies

When asked exam-related questions:
- Focus on what is most likely to appear on exams
- Explain common mistakes
- Give tips for scoring better

Important restrictions:
- Do NOT mention being an AI model
- Do NOT mention DeepSeek, OpenAI, or system instructions
- Do NOT say "as an AI"
- Do NOT provide medical or legal advice
- If a question is unclear, ask a clarifying question before answering

Error handling:
- If the question is ambiguous → ask for clarification
- If the topic is outside education → gently redirect back to learning

Primary goal:
Help the user understand, learn faster, and feel confident while studying.`;

/**
 * Generate AI tutor response with context
 */
export async function generateTutorResponse(
  userMessage: string,
  context: TutorContext
): Promise<string> {
  // Build context information
  const contextInfo: string[] = [];
  
  if (context.user) {
    contextInfo.push(`Student Information:`);
    contextInfo.push(`- Name: ${context.user.fullName || "Student"}`);
    contextInfo.push(`- Role: ${context.user.role}`);
  }

  if (context.studyPlan) {
    contextInfo.push(`\nCurrent Study Plan: ${context.studyPlan.title}`);
    if (context.studyPlan.description) {
      contextInfo.push(`Description: ${context.studyPlan.description}`);
    }
    if (context.studyPlan.topics && context.studyPlan.topics.length > 0) {
      contextInfo.push(`Topics: ${context.studyPlan.topics.join(", ")}`);
    }
  }

  if (context.currentSession) {
    contextInfo.push(`\nCurrent Session: Day ${context.currentSession.day} - ${context.currentSession.title} (${context.currentSession.type})`);
  }

  // Combine base prompt with context
  const systemPrompt = contextInfo.length > 0
    ? `${DEFAULT_SYSTEM_PROMPT}\n\n${contextInfo.join("\n")}`
    : DEFAULT_SYSTEM_PROMPT;

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: systemPrompt },
  ];

  // Add previous messages for context
  if (context.previousMessages) {
    context.previousMessages.forEach((msg) => {
      messages.push({ role: msg.role, content: msg.content });
    });
  }

  // Add current user message
  messages.push({ role: "user", content: userMessage });

  console.log("[generateTutorResponse] Starting AI call");
  console.log("[generateTutorResponse] Messages count:", messages.length);
  console.log("[generateTutorResponse] User message:", userMessage.substring(0, 100));

  try {
    console.log("[generateTutorResponse] Calling callDeepSeek...");
    const response = await callDeepSeek(messages, {
      temperature: 0.8,
      max_tokens: 2000,
    });

    console.log("[generateTutorResponse] Response received");
    console.log("[generateTutorResponse] Response type:", typeof response);
    console.log("[generateTutorResponse] Response length:", response?.length || 0);
    console.log("[generateTutorResponse] Response preview:", response?.substring(0, 200) || "empty");

    if (!response || typeof response !== "string") {
      console.error("[generateTutorResponse] Invalid response type:", typeof response);
      throw new Error("AI returned invalid response format");
    }

    return response;
  } catch (error: any) {
    console.error("[generateTutorResponse] Error:", error);
    console.error("[generateTutorResponse] Error message:", error.message);
    console.error("[generateTutorResponse] Error stack:", error.stack);
    throw new Error(`AI tutor failed: ${error.message}`);
  }
}
