import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  generateVideoSessionContent,
  generateSummarySessionContent,
  generateQuizSessionContent,
  generateFlashcardsSessionContent,
  type SessionGenerationContext,
} from "@/lib/ai/sessions";

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  const apiKey = supabaseServiceRoleKey || supabaseAnonKey;
  if (!apiKey) throw new Error("Missing Supabase API key");
  
  return createClient(supabaseUrl, apiKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    const supabase = getSupabaseClient();

    // Get session with plan info
    const { data: session, error: sessionError } = await supabase
      .from("sessions")
      .select("*, study_plans!inner(id, title, description, settings, user_id, materials, subject)")
      .eq("id", sessionId)
      .single();

    if (sessionError || !session) {
      return NextResponse.json({ success: false, error: "Session not found" }, { status: 404 });
    }

    const plan = (session as any).study_plans;
    if (plan.user_id !== userId) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    // Check if content already exists
    const { data: existingContent } = await supabase
      .from("session_content")
      .select("*")
      .eq("session_id", sessionId)
      .single();

    if (existingContent) {
      return NextResponse.json({
        success: true,
        data: existingContent.content,
        cached: true,
      });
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
        .order("day_index", { ascending: true })
        .limit(5);
      previousSessions = data;
    } else {
      // Fallback to day field
      const { data } = await supabase
        .from("sessions")
        .select("title, type, day_index, day")
        .eq("plan_id", plan.id)
        .lt("day", currentDay)
        .order("day", { ascending: true })
        .limit(5);
      previousSessions = data;
    }

    // Extract materials text
    const materialsText = Array.isArray(plan.materials)
      ? plan.materials.map((m: any) => m.content || "").join("\n\n")
      : "";

    // Build context
    const context: SessionGenerationContext = {
      planTitle: plan.title,
      planDescription: plan.description || undefined,
      topics: plan.settings?.topics || [plan.subject].filter(Boolean),
      sessionTitle: session.title,
      sessionDescription: session.description || undefined,
      day: session.day_index || session.day,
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
        content = await generateQuizSessionContent(context, 15);
        break;
      case "flashcards":
        content = await generateFlashcardsSessionContent(context, 15);
        break;
      default:
        return NextResponse.json(
          { success: false, error: `Unknown session type: ${session.type}` },
          { status: 400 }
        );
    }

    // Save content
    const { error: saveError } = await supabase
      .from("session_content")
      .insert({
        session_id: sessionId,
        content_type: session.type,
        content,
      });

    if (saveError) {
      console.error("Failed to save content:", saveError);
      return NextResponse.json(
        { success: false, error: "Failed to save content" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: content,
      cached: false,
    });
  } catch (error: any) {
    console.error("[API /api/sessions/content] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate content" },
      { status: 500 }
    );
  }
}
