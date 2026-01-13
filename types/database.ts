// Database type definitions matching Supabase schema

export interface Database {
  public: {
    Tables: {
      institutions: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: "student" | "instructor" | "admin";
          institution_id: string | null;
          avatar_url: string | null;
          profile_data: Record<string, any>;
          onboarding_completed: boolean;
          onboarding_data: Record<string, any>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role: "student" | "instructor" | "admin";
          institution_id?: string | null;
          avatar_url?: string | null;
          profile_data?: Record<string, any>;
          onboarding_completed?: boolean;
          onboarding_data?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          role?: "student" | "instructor" | "admin";
          institution_id?: string | null;
          avatar_url?: string | null;
          profile_data?: Record<string, any>;
          onboarding_completed?: boolean;
          onboarding_data?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
      };
      study_plans: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          exam_date: string | null;
          study_duration_weeks: number | null;
          weekly_hours: number | null;
          status: "active" | "completed" | "paused" | "archived";
          settings: Record<string, any>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          exam_date?: string | null;
          study_duration_weeks?: number | null;
          weekly_hours?: number | null;
          status?: "active" | "completed" | "paused" | "archived";
          settings?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string | null;
          exam_date?: string | null;
          study_duration_weeks?: number | null;
          weekly_hours?: number | null;
          status?: "active" | "completed" | "paused" | "archived";
          settings?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
        };
      };
      sessions: {
        Row: {
          id: string;
          plan_id: string;
          day: number;
          type: "video" | "quiz" | "flashcards" | "summary";
          title: string;
          description: string | null;
          content: Record<string, any>;
          scheduled_date: string | null;
          status: "locked" | "available" | "completed";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          plan_id: string;
          day: number;
          type: "video" | "quiz" | "flashcards" | "summary";
          title: string;
          description?: string | null;
          content?: Record<string, any>;
          scheduled_date?: string | null;
          status?: "locked" | "available" | "completed";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          plan_id?: string;
          day?: number;
          type?: "video" | "quiz" | "flashcards" | "summary";
          title?: string;
          description?: string | null;
          content?: Record<string, any>;
          scheduled_date?: string | null;
          status?: "locked" | "available" | "completed";
          created_at?: string;
          updated_at?: string;
        };
      };
      session_completions: {
        Row: {
          id: string;
          session_id: string;
          user_id: string;
          completed: boolean;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          user_id: string;
          completed?: boolean;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          user_id?: string;
          completed?: boolean;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      session_attempts: {
        Row: {
          id: string;
          session_id: string;
          user_id: string;
          attempt_id: string;
          score: number;
          completed_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          user_id: string;
          attempt_id: string;
          score?: number;
          completed_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          user_id?: string;
          attempt_id?: string;
          score?: number;
          completed_at?: string;
          created_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          status: "active" | "finished" | "archived";
          tags: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          status?: "active" | "finished" | "archived";
          tags?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string | null;
          status?: "active" | "finished" | "archived";
          tags?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

// Helper types
export type User = Database["public"]["Tables"]["users"]["Row"];
export type StudyPlan = Database["public"]["Tables"]["study_plans"]["Row"];
export type Session = Database["public"]["Tables"]["sessions"]["Row"];
export type SessionCompletion = Database["public"]["Tables"]["session_completions"]["Row"];
export type SessionAttempt = Database["public"]["Tables"]["session_attempts"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Institution = Database["public"]["Tables"]["institutions"]["Row"];
