"use client";

import { useState } from "react";
import InstructorSidebar from "./InstructorSidebar";
import InstructorDashboard from "./InstructorDashboard";

type InstructorSection = 
  | "dashboard"
  | "courses"
  | "cohorts"
  | "ai-hub"
  | "study-plans"
  | "analytics"
  | "settings"
  | "help";

export default function InstructorLayout() {
  const [activeSection, setActiveSection] = useState<InstructorSection>("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      <InstructorSidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 ml-64 relative">
        <InstructorDashboard activeSection={activeSection} />
      </main>
    </div>
  );
}

