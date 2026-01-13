"use client";

import InstructorDashboardContent from "./pages/InstructorDashboardContent";
import InstructorCoursesContent from "./pages/InstructorCoursesContent";
import InstructorCohortsContent from "./pages/InstructorCohortsContent";
import InstructorAIHubContent from "./pages/InstructorAIHubContent";
import InstructorStudyPlansContent from "./pages/InstructorStudyPlansContent";
import InstructorAnalyticsContent from "./pages/InstructorAnalyticsContent";
import InstructorSettingsContent from "./pages/InstructorSettingsContent";
import InstructorHelpContent from "./pages/InstructorHelpContent";

type InstructorSection = 
  | "dashboard"
  | "courses"
  | "cohorts"
  | "ai-hub"
  | "study-plans"
  | "analytics"
  | "settings"
  | "help";

interface InstructorDashboardProps {
  activeSection: InstructorSection;
}

export default function InstructorDashboard({ activeSection }: InstructorDashboardProps) {
  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <InstructorDashboardContent />;
      case "courses":
        return <InstructorCoursesContent />;
      case "cohorts":
        return <InstructorCohortsContent />;
      case "ai-hub":
        return <InstructorAIHubContent />;
      case "study-plans":
        return <InstructorStudyPlansContent />;
      case "analytics":
        return <InstructorAnalyticsContent />;
      case "settings":
        return <InstructorSettingsContent />;
      case "help":
        return <InstructorHelpContent />;
      default:
        return <InstructorDashboardContent />;
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div
        key={activeSection}
        className="animate-fade-in"
        style={{
          animation: "fadeIn 0.4s ease-in-out, slideUp 0.4s ease-out",
        }}
      >
        {renderSection()}
      </div>
    </div>
  );
}

