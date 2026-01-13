import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { generateStudyPlan, type StudyPlanInput } from "@/lib/ai/study-plan";

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  
  const apiKey = supabaseServiceRoleKey || supabaseAnonKey;
  if (!apiKey) {
    throw new Error("Missing Supabase API key");
  }
  
  return createClient(supabaseUrl, apiKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      userId, 
      examDate, 
      studyDurationWeeks, 
      weeklyHours, 
      subjects, 
      learningPreferences, 
      extractedMaterials 
    } = body;

    if (!userId) {
      return NextResponse.json({ success: false, error: "User ID required" }, { status: 401 });
    }

    if (!subjects || (Array.isArray(subjects) && subjects.length === 0)) {
      return NextResponse.json({ success: false, error: "At least one subject is required" }, { status: 400 });
    }

    if (!studyDurationWeeks || studyDurationWeeks < 1) {
      return NextResponse.json({ success: false, error: "Study duration must be at least 1 week" }, { status: 400 });
    }

    if (!weeklyHours || weeklyHours < 1) {
      return NextResponse.json({ success: false, error: "Weekly hours must be at least 1" }, { status: 400 });
    }

    const supabase = getSupabaseClient();

    // Check rate limit (max 3 plans per day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStart = today.toISOString();
    
    const { count } = await supabase
      .from("study_plan_generations")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", todayStart);

    if (count && count >= 3) {
      return NextResponse.json(
        { success: false, error: "Maximum 3 study plans per day. Please try again tomorrow." },
        { status: 429 }
      );
    }

    // Convert examDate to ISO format if provided
    let examDateISO: string | null = null;
    if (examDate) {
      try {
        const dateStr = examDate.trim();
        
        // If already in ISO format (YYYY-MM-DD), use it directly
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
          examDateISO = dateStr;
        } else if (dateStr.includes('/')) {
          // Handle formats like "mm/dd/yyyy", "dd/mm/yyyy", "18/01/26", etc.
          const parts = dateStr.split('/');
          if (parts.length === 3) {
            let year = parseInt(parts[2]);
            let month = parseInt(parts[0]);
            let day = parseInt(parts[1]);
            
            // If year is 2 digits, assume 20xx
            if (year < 100) {
              year = 2000 + year;
            }
            
            // Try to detect if it's mm/dd/yyyy or dd/mm/yyyy
            // If first part > 12, it's likely dd/mm/yyyy
            if (month > 12) {
              // Swap day and month
              [day, month] = [month, day];
            }
            
            const date = new Date(year, month - 1, day);
            if (!isNaN(date.getTime())) {
              examDateISO = date.toISOString().split('T')[0]; // YYYY-MM-DD
            }
          }
        } else {
          // Try to parse as ISO or other standard formats
          const date = new Date(dateStr);
          if (!isNaN(date.getTime())) {
            examDateISO = date.toISOString().split('T')[0];
          }
        }
      } catch (e) {
        console.warn("Failed to parse exam date:", examDate, e);
        // Continue without exam date
      }
    }

    // Prepare learning preferences object
    const prefs = learningPreferences || {};
    const learningPrefsObj = {
      video: prefs.includes?.("videos") || prefs.video || false,
      summary: prefs.includes?.("summaries") || prefs.summary || false,
      quiz: prefs.includes?.("quizzes") || prefs.quiz || false,
      flashcards: prefs.includes?.("flashcards") || prefs.flashcards || false,
    };

    // Generate study plan structure
    const input: StudyPlanInput = {
      examDate: examDateISO || undefined,
      studyDurationWeeks,
      weeklyHours,
      subjects: Array.isArray(subjects) ? subjects : [subjects],
      learningPreferences: learningPrefsObj,
      extractedMaterials: extractedMaterials || undefined,
    };

    const generatedPlan = await generateStudyPlan(input);

    // Save plan to database
    const { data: plan, error: planError } = await supabase
      .from("study_plans")
      .insert({
        user_id: userId,
        title: generatedPlan.title,
        description: generatedPlan.description,
        subject: generatedPlan.subject,
        exam_date: examDateISO, // Use converted ISO date
        study_duration_weeks: studyDurationWeeks,
        weekly_hours: weeklyHours,
        status: "active",
        settings: {
          subjects: generatedPlan.sessions.map(s => s.sessionType),
          totalDays: generatedPlan.totalDays,
        },
        learning_preferences: learningPrefsObj,
        materials: extractedMaterials ? [{ type: "text", content: extractedMaterials }] : [],
      })
      .select()
      .single();

    if (planError || !plan) {
      console.error("Failed to save plan:", planError);
      return NextResponse.json(
        { success: false, error: planError?.message || "Failed to save plan" },
        { status: 500 }
      );
    }

    // Create sessions (only first one is available)
    const sessions = generatedPlan.sessions.map((session, idx) => ({
      plan_id: plan.id,
      day: session.dayIndex, // For backward compatibility
      day_index: session.dayIndex, // New field
      type: session.sessionType,
      title: session.title,
      description: session.description || null,
      content: {},
      status: idx === 0 ? "available" : "locked", // First session unlocked
    }));

    const { error: sessionsError } = await supabase
      .from("sessions")
      .insert(sessions);

    if (sessionsError) {
      console.error("Failed to create sessions:", sessionsError);
      // Try to delete the plan if sessions failed
      await supabase.from("study_plans").delete().eq("id", plan.id);
      return NextResponse.json(
        { success: false, error: "Failed to create sessions" },
        { status: 500 }
      );
    }

    // Record generation for rate limiting
    await supabase
      .from("study_plan_generations")
      .insert({ user_id: userId, plan_id: plan.id });

    return NextResponse.json({
      success: true,
      data: { planId: plan.id },
    });
  } catch (error: any) {
    console.error("[API /api/study-plans/generate] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate plan" },
      { status: 500 }
    );
  }
}
