"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import StudyBuddyContent from "./pages/StudyBuddyContent";
import AITutorContent from "./pages/AITutorContent";
import StudyPlanContent from "./pages/StudyPlanContent";
import StudyPlanDetailContent from "./pages/StudyPlanDetailContent";
import LibraryContent from "./pages/LibraryContent";
import ProgressContent from "./pages/ProgressContent";
import SettingsContent from "./pages/SettingsContent";
import InstructorsContent from "./pages/InstructorsContent";
import InstructorMaterialsContent from "./pages/InstructorMaterialsContent";
import HelpContent from "./pages/HelpContent";

type Section = 
  | "study-buddy"
  | "ai-tutor"
  | "study-plan"
  | "library"
  | "progress"
  | "instructors"
  | "settings"
  | "help";

interface DashboardProps {
  activeSection: Section;
}

export default function Dashboard({ activeSection }: DashboardProps) {
  const pathname = usePathname();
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
  
  // Check if we're on a study plan detail page
  const studyPlanDetailMatch = pathname?.match(/^\/study-plan\/([^/]+)$/);
  const planId = studyPlanDetailMatch ? studyPlanDetailMatch[1] : null;

  // Check if we're on an instructor materials page
  const instructorMaterialsMatch = pathname?.match(/^\/instructors\/([^/]+)$/);
  const instructorId = instructorMaterialsMatch ? instructorMaterialsMatch[1] : null;

  const renderSection = () => {
    // Handle instructor materials route (only if user has institution)
    if (instructorId && hasInstitution) {
      return <InstructorMaterialsContent instructorId={instructorId} />;
    }
    
    // Handle study plan detail route
    if (planId) {
      return <StudyPlanDetailContent planId={planId} />;
    }
    
    // Handle regular sections
    switch (activeSection) {
      case "study-buddy":
        return <StudyBuddyContent />;
      case "ai-tutor":
        return <AITutorContent />;
      case "study-plan":
        return <StudyPlanContent />;
      case "library":
        return <LibraryContent />;
      case "progress":
        return <ProgressContent />;
      case "instructors":
        // Only show instructors section if user has institution
        if (hasInstitution) {
          return <InstructorsContent />;
        }
        // Fallback to study-buddy if no institution
        return <StudyBuddyContent />;
      case "settings":
        return <SettingsContent />;
      case "help":
        return <HelpContent />;
      default:
        return <StudyBuddyContent />;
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

