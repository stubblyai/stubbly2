"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BookOpen, FileQuestion, Brain, Calendar, ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase/client";
import EmptyState from "@/components/EmptyState";

export default function InstructorsContent() {
  const router = useRouter();
  const { profile, loading: authLoading } = useAuth();
  const [instructors, setInstructors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInstructors = async () => {
      if (authLoading) return;
      
      setLoading(true);
      try {
        // Fetch instructors from the same institution
        if (profile?.institution_id) {
          const { data, error } = await supabase
            .from("users")
            .select("id, full_name, email, avatar_url, profile_data")
            .eq("institution_id", profile.institution_id)
            .eq("role", "instructor");

          if (!error && data) {
            setInstructors(data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch instructors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstructors();
  }, [authLoading, profile?.institution_id]);

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">My Instructors</h1>
          <p className="text-gray-500 text-sm">Browse materials from your instructors</p>
        </div>

        {/* Instructor Cards Grid */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading instructors...</div>
        ) : instructors.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="No Instructors Available"
            description={
              profile?.role === "instructor"
                ? "You haven't been assigned to any institution yet. Contact your administrator to get started."
                : "No instructors are available in your institution yet. Check back later or contact your administrator."
            }
            action={
              profile?.role === "student"
                ? {
                    label: "Browse Study Plans",
                    onClick: () => router.push("/study-plan"),
                  }
                : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {instructors.map((instructor) => {
              const InstructorAvatar = ({ instructor }: { instructor: any }) => {
                const [imageError, setImageError] = useState(false);
                const initials = instructor.full_name
                  ?.split(" ")
                  .map((n: string) => n[0])
                  .join("")
                  .toUpperCase() || "IN";
                
                if (!instructor.avatar_url || imageError) {
                  return (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                      {initials}
                    </div>
                  );
                }
                
                return (
                  <div className="relative w-24 h-24 rounded-full overflow-hidden shadow-md ring-2 ring-white">
                    <Image
                      src={instructor.avatar_url}
                      alt={instructor.full_name || "Instructor"}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                      unoptimized
                    />
                  </div>
                );
              };
              
              return (
                <div
                  key={instructor.id}
                  className="bg-white rounded-xl card-shadow p-5 hover:card-shadow-hover hover:scale-[1.02] transition-all duration-200 flex flex-col"
                >
                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    <InstructorAvatar instructor={instructor} />
                  </div>

                  {/* Name with verification badge */}
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{instructor.full_name || "Instructor"}</h3>
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  </div>

                  {/* Email */}
                  <p className="text-sm text-gray-500 text-center mb-4">{instructor.email}</p>

                  {/* View Materials Button */}
                  <button
                    onClick={() => router.push(`/instructors/${instructor.id}`)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-[1.02] transition-all active:scale-[0.98] mt-auto"
                  >
                    View Materials
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
