import { NextRequest, NextResponse } from "next/server";
import { generateTutorResponse, type TutorContext } from "@/lib/ai/tutor";
import { createClient } from "@supabase/supabase-js";

// Create Supabase client for server-side operations
function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL environment variable");
  }
  
  // Use service role key if available, otherwise fall back to anon key
  // Note: With RLS disabled, anon key should work fine
  const apiKey = supabaseServiceRoleKey || supabaseAnonKey;
  
  if (!apiKey) {
    throw new Error("Missing Supabase API key (SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY)");
  }
  
  return createClient(supabaseUrl, apiKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, userId, userFullName, userRole, chatId, context } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { success: false, error: "Message is required" },
        { status: 400 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "User not authenticated" },
        { status: 401 }
      );
    }

    const supabase = getSupabaseClient();

    // STEP 1: Create or get chat
    let currentChatId = chatId;
    if (!currentChatId) {
      // Create new chat
      const { data: newChat, error: chatError } = await supabase
        .from("ai_chats")
        .insert({
          user_id: userId,
          title: message.substring(0, 50) + (message.length > 50 ? "..." : ""),
        })
        .select()
        .single();

      if (chatError || !newChat) {
        console.error("[API /api/ai/tutor] Error creating chat:", chatError);
        return NextResponse.json(
          { success: false, error: "Failed to create chat" },
          { status: 500 }
        );
      }
      currentChatId = newChat.id;
    }

    // STEP 2: Save user message
    const { error: userMsgError } = await supabase
      .from("ai_messages")
      .insert({
        chat_id: currentChatId,
        role: "user",
        content: message,
      });

    if (userMsgError) {
      console.error("[API /api/ai/tutor] Error saving user message:", userMsgError);
      // Continue anyway - don't block AI response
    }

    // STEP 3: Fetch message history for context
    const { data: messageHistory, error: historyError } = await supabase
      .from("ai_messages")
      .select("role, content")
      .eq("chat_id", currentChatId)
      .order("created_at", { ascending: true });

    if (historyError) {
      console.error("[API /api/ai/tutor] Error fetching history:", historyError);
    }

    // Build tutor context
    const tutorContext: TutorContext = {
      user: {
        id: userId,
        fullName: userFullName || undefined,
        role: (userRole as "student" | "instructor") || "student",
      },
    };

    // Add study plan context if provided
    if (context?.planId) {
      const { data: plan } = await supabase
        .from("study_plans")
        .select("id, title, description, settings")
        .eq("id", context.planId)
        .eq("user_id", userId)
        .single();

      if (plan) {
        tutorContext.studyPlan = {
          id: plan.id,
          title: plan.title,
          description: plan.description || undefined,
          topics: plan.settings?.topics || [],
        };
      }
    }

    // Add session context if provided
    if (context?.sessionId) {
      const { data: session } = await supabase
        .from("sessions")
        .select("id, title, type, day, study_plans!inner(user_id)")
        .eq("id", context.sessionId)
        .single();

      if (session) {
        const plan = (session as any).study_plans;
        if (plan.user_id === userId) {
          tutorContext.currentSession = {
            id: session.id,
            title: session.title,
            type: session.type,
            day: session.day,
          };
        }
      }
    }

    // Add previous messages from database (excluding the one we just added)
    if (messageHistory && messageHistory.length > 0) {
      // Remove the last message (the one we just saved) to avoid duplication
      const previousMessages = messageHistory.slice(0, -1).map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      }));
      tutorContext.previousMessages = previousMessages;
    }

    // STEP 4: Generate AI response
    let responseText: string;
    try {
      responseText = await generateTutorResponse(message, tutorContext);
    } catch (aiError: any) {
      console.error("[API /api/ai/tutor] AI generation error:", aiError);
      responseText = "I'm sorry, I encountered an error while generating a response. Please try again.";
    }

    // STEP 5: Save AI response
    const { error: aiMsgError } = await supabase
      .from("ai_messages")
      .insert({
        chat_id: currentChatId,
        role: "assistant",
        content: responseText,
      });

    if (aiMsgError) {
      console.error("[API /api/ai/tutor] Error saving AI message:", aiMsgError);
      // Continue anyway - return response to user
    }

    return NextResponse.json({
      success: true,
      data: {
        role: "assistant",
        content: responseText,
        chatId: currentChatId,
      },
    });
  } catch (error: any) {
    console.error("[API /api/ai/tutor] Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate response",
      },
      { status: 500 }
    );
  }
}
