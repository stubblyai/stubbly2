"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

export default function Home() {
  useEffect(() => {
    const redirect = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/auth";
      }
    };

    redirect();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-500">Loading...</div>
    </div>
  );
}
