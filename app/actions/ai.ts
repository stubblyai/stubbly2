"use server";

import { createServerClient } from "@/lib/supabase/server";
import { getServerUser } from "@/lib/auth/utils";
import {
  generateStudyPlan,
  type StudyPlanInput,
  type GeneratedStudyPlan,
} from "@/lib/ai/study-plan";
import {
  generateVideoSessionContent,
  generateSummarySessionContent,
  generateQuizSessionContent,
  generateFlashcardsSessionContent,
  type SessionGenerationContext,
} from "@/lib/ai/sessions";
import { generateTutorResponse, type TutorContext } from "@/lib/ai/tutor";

/**
 * Generate and save a study plan using AI
 */
export async function generateAndSaveStudyPlan(input: StudyPlanInput) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    // Generate study plan structure using AI
    const generatedPlan = await generateStudyPlan(input);

    // Save plan to database
    const supabase = createServerClient();
    const { data: plan, error: planError } = await supabase
      .from("study_plans")
      .insert({
        user_id: user.id,
        title: generatedPlan.title,
        description: generatedPlan.description,
        exam_date: input.examDate,
        study_duration_weeks: input.studyDurationWeeks,
        weekly_hours: input.weeklyHours,
        status: "active",
        settings: {
          topics: (generatedPlan as any).topics || input.topics || [],
          pacing: (generatedPlan as any).pacing || {},
          totalDays: generatedPlan.totalDays,
        },
        subject: (generatedPlan as any).subject || input.subject || input.topics?.[0] || "General",
      })
      .select()
      .single();

    if (planError || !plan) {
      return {
        success: false,
        error: planError?.message || "Failed to save study plan",
      };
    }

    // Create sessions (without content - generated on-demand)
    // Support both old and new format for compatibility
    const sessions = generatedPlan.sessions.map((session, idx) => ({
      plan_id: plan.id,
      day: (session as any).day || (session as any).dayIndex || idx + 1,
      day_index: (session as any).dayIndex || (session as any).day || idx + 1,
      type: (session as any).type || (session as any).sessionType,
      title: session.title,
      description: session.description || null,
      content: {}, // Empty - will be generated on-demand
      scheduled_date: (session as any).scheduledDate || null,
      status: idx === 0 ? "available" : "locked" as const, // First session unlocked
    }));

    const { error: sessionsError } = await supabase
      .from("sessions")
      .insert(sessions);

    if (sessionsError) {
      // Plan was created but sessions failed - still return success but log error
      console.error("Failed to create sessions:", sessionsError);
      return {
        success: true,
        data: plan,
        warning: "Plan created but some sessions failed to create",
      };
    }

    return {
      success: true,
      data: plan,
    };
  } catch (error: any) {
    console.error("Failed to generate study plan:", error);
    return {
      success: false,
      error: error.message || "Failed to generate study plan",
    };
  }
}

/**
 * Generate session content on-demand
 */
export async function generateSessionContent(
  sessionId: string,
  forceRegenerate: boolean = false
) {
  try {
    const user = await getServerUser();
    if (!user) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    const supabase = createServerClient();

    // Get session with plan info
    const { data: session, error: sessionError } = await supabase
      .from("sessions")
      .select("*, study_plans!inner(id, title, description, settings, user_id)")
      .eq("id", sessionId)
      .single();

    if (sessionError || !session) {
      return {
        success: false,
        error: "Session not found",
      };
    }

    const plan = (session as any).study_plans;

    // Verify user owns the plan
    if (plan.user_id !== user.id) {
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    // Check if content already exists in session_content table
    const { data: existingContent } = await supabase
      .from("session_content")
      .select("*")
      .eq("session_id", sessionId)
      .single();

    if (!forceRegenerate && existingContent) {
      return {
        success: true,
        data: existingContent.content,
        cached: true,
      };
    }

    // Fallback: check old sessions.content field
    if (!forceRegenerate && session.content && Object.keys(session.content).length > 0) {
      return {
        success: true,
        data: session.content,
        cached: true,
      };
    }

    // Get previous sessions for context (support both day and day_index)
    const currentDay = session.day_index || session.day;
    let previousSessions;
    
    // Try with day_index first
    if (session.day_index) {
      const { data } = await supabase
        .from("sessions")
        .select("title, type, day_index, day")
        .eq("plan_id", plan.id)
        .lt("day_index", currentDay)
        .order("day_index", { ascending: false })
        .limit(5);
      previousSessions = data;
    } else {
      // Fallback to day field
      const { data } = await supabase
        .from("sessions")
        .select("title, type, day_index, day")
        .eq("plan_id", plan.id)
        .lt("day", currentDay)
        .order("day", { ascending: false })
        .limit(5);
      previousSessions = data;
    }

    // Build context
    const context: SessionGenerationContext = {
      planTitle: plan.title,
      planDescription: plan.description || undefined,
      topics: plan.settings?.topics || [plan.subject].filter(Boolean),
      sessionTitle: session.title,
      sessionDescription: session.description || undefined,
      day: currentDay,
      previousSessions: previousSessions?.map((s) => ({
        title: s.title,
        type: s.type,
        day: s.day_index || s.day,
      })),
    };

    // Generate content based on type
    let content: any;
    switch (session.type) {
      case "video":
        content = await generateVideoSessionContent(context);
        break;
      case "summary":
        content = await generateSummarySessionContent(context);
        break;
      case "quiz":
        content = await generateQuizSessionContent(context, 15); // Minimum 15 questions
        break;
      case "flashcards":
        content = await generateFlashcardsSessionContent(context, 15); // Minimum 15 cards
        break;
      default:
        return {
          success: false,
          error: `Unknown session type: ${session.type}`,
        };
    }

    // Save generated content to session_content table
    const { error: saveError } = await supabase
      .from("session_content")
      .upsert({
        session_id: sessionId,
        content_type: session.type,
        content,
      }, {
        onConflict: "session_id",
      });

    if (saveError) {
      console.error("Failed to save to session_content, falling back to sessions.content:", saveError);
      // Fallback: save to sessions.content for backward compatibility
      const { error: updateError } = await supabase
        .from("sessions")
        .update({ content })
        .eq("id", sessionId);

      if (updateError) {
        return {
          success: false,
          error: updateError.message,
        };
      }
    }

    return {
      success: true,
      data: content,
      cached: false,
    };
  } catch (error: any) {
    console.error("Failed to generate session content:", error);
    return {
      success: false,
      error: error.message || "Failed to generate session content",
    };
  }
}

/**
 * AI Tutor chat
 */
export async function chatWithTutor(
  message: string,
  context?: {
    planId?: string;
    sessionId?: string;
  }
) {
  console.log("[chatWithTutor] Function started");
  console.log("[chatWithTutor] Message:", message);
  console.log("[chatWithTutor] Context:", JSON.stringify(context, null, 2));

  try {
    const user = await getServerUser();
    if (!user) {
      console.log("[chatWithTutor] Unauthorized - no user");
      return {
        success: false,
        error: "Unauthorized",
      };
    }

    console.log("[chatWithTutor] User authenticated:", user.id);

    const supabase = createServerClient();

    // Build tutor context
    const tutorContext: TutorContext = {
      user: {
        id: user.id,
        fullName: user.full_name || undefined,
        role: (user.role as "student" | "instructor") || "student",
      },
    };

    // Add study plan context if provided
    if (context?.planId) {
      console.log("[chatWithTutor] Fetching study plan:", context.planId);
      const { data: plan } = await supabase
        .from("study_plans")
        .select("id, title, description, settings")
        .eq("id", context.planId)
        .eq("user_id", user.id)
        .single();

      if (plan) {
        tutorContext.studyPlan = {
          id: plan.id,
          title: plan.title,
          description: plan.description || undefined,
          topics: plan.settings?.topics || [],
        };
        console.log("[chatWithTutor] Study plan context added:", plan.title);
      }
    }

    // Add session context if provided
    if (context?.sessionId) {
      console.log("[chatWithTutor] Fetching session:", context.sessionId);
      const { data: session } = await supabase
        .from("sessions")
        .select("id, title, type, day, study_plans!inner(user_id)")
        .eq("id", context.sessionId)
        .single();

      if (session) {
        const plan = (session as any).study_plans;
        if (plan.user_id === user.id) {
          tutorContext.currentSession = {
            id: session.id,
            title: session.title,
            type: session.type,
            day: session.day,
          };
          console.log("[chatWithTutor] Session context added:", session.title);
        }
      }
    }

    console.log("[chatWithTutor] Calling generateTutorResponse...");
    // Generate response
    const responseText = await generateTutorResponse(message, tutorContext);
    console.log("[chatWithTutor] Response received, length:", responseText?.length || 0);
    console.log("[chatWithTutor] Response preview:", responseText?.substring(0, 100) || "empty");

    // Ensure we always return the expected format
    if (!responseText || typeof responseText !== "string") {
      console.error("[chatWithTutor] Invalid response format:", typeof responseText);
      return {
        success: true,
        data: {
          role: "assistant",
          content: "I apologize, but I'm having trouble generating a response right now. Please try rephrasing your question or try again in a moment.",
        },
      };
    }

    return {
      success: true,
      data: {
        role: "assistant",
        content: responseText,
      },
    };
  } catch (error: any) {
    console.error("[chatWithTutor] Error caught:", error);
    console.error("[chatWithTutor] Error message:", error.message);
    console.error("[chatWithTutor] Error stack:", error.stack);

    // Return user-friendly fallback instead of error
    return {
      success: true,
      data: {
        role: "assistant",
        content: "I apologize, but I encountered an issue while processing your request. This might be due to a temporary service interruption. Please try again in a moment, or rephrase your question.",
      },
    };
  }
}
