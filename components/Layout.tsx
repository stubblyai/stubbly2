"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

type Section = 
  | "study-buddy"
  | "ai-tutor"
  | "study-plan"
  | "library"
  | "progress"
  | "instructors"
  | "settings"
  | "help";

export default function Layout() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<Section>("study-buddy");
  const [hasInstitution, setHasInstitution] = useState(false);

  // Check if user has institution
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userInstitution = localStorage.getItem("user-institution");
      if (userInstitution) {
        setHasInstitution(true);
      }
    }
  }, []);

  // Sync activeSection with pathname
  useEffect(() => {
    if (pathname) {
      if (pathname === "/" || pathname.startsWith("/study-buddy")) {
        setActiveSection("study-buddy");
      } else if (pathname.startsWith("/ai-tutor")) {
        setActiveSection("ai-tutor");
      } else if (pathname.startsWith("/study-plan")) {
        setActiveSection("study-plan");
      } else if (pathname.startsWith("/library")) {
        setActiveSection("library");
      } else if (pathname.startsWith("/progress")) {
        setActiveSection("progress");
      } else if (pathname.startsWith("/instructors")) {
        // Only allow instructors section if user has institution
        if (hasInstitution) {
          setActiveSection("instructors");
        } else {
          // Redirect to home if trying to access instructors without institution
          setActiveSection("study-buddy");
        }
      } else if (pathname.startsWith("/settings")) {
        setActiveSection("settings");
      } else if (pathname.startsWith("/help")) {
        setActiveSection("help");
      }
    }
  }, [pathname, hasInstitution]);

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 ml-64 relative">
        <Dashboard activeSection={activeSection} />
      </main>
    </div>
  );
}

