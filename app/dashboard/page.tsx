"use client";

import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { supabase } from "@/lib/supabase/client";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          // No session - redirect to auth
          window.location.href = "/auth";
          return;
        }

        // Session exists - render dashboard
        setLoading(false);
      } catch (error) {
        console.error("Error checking session:", error);
        window.location.href = "/auth";
      }
    };

    checkSession();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return <Layout />;
}
