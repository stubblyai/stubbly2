"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Bell, User, FileText, HelpCircle, BookOpen, File, FileCheck } from "lucide-react";
import StudyFileTab from "./tabs/StudyFileTab";
import MultipleChoiceTab from "./tabs/MultipleChoiceTab";
import FlashcardsTab from "./tabs/FlashcardsTab";
import NotesTab from "./tabs/NotesTab";
import SummaryTab from "./tabs/SummaryTab";
import StubblyBot from "./StubblyBot";

type TabType = "study-file" | "multiple-choice" | "flashcards" | "notes" | "summary";

interface ProjectPageProps {
  projectId: string;
}

export default function ProjectPage({ projectId }: ProjectPageProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("study-file");
  const [projectName] = useState("Project Name"); // Dummy data

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Left: Back button + Logo */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-center">
              <Image
                src="/stubbly-logo.png"
                alt="Stubbly.ai"
                width={100}
                height={24}
                className="h-6 w-auto"
                priority
              />
            </div>
          </div>

          {/* Center: Project Name */}
          <div className="flex-1 flex justify-center">
            <h1 className="text-lg font-semibold text-gray-900">{projectName}</h1>
          </div>

          {/* Right: User + Notifications */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors relative">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-medium text-sm">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 bg-white border-b border-gray-100">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center gap-1 px-6">
            {[
              { id: "study-file", label: "Study File", icon: FileText },
              { id: "multiple-choice", label: "Multiple Choice", icon: HelpCircle },
              { id: "flashcards", label: "Flashcards", icon: BookOpen },
              { id: "notes", label: "Notes", icon: File },
              { id: "summary", label: "Summary", icon: FileCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? "text-primary-500"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area - Two Column Layout */}
      <div className="flex-1 flex overflow-hidden max-w-[1600px] mx-auto w-full">
        {/* Left Column - Scrollable Project Content */}
        <div className="flex-1 min-w-0 bg-gray-50 overflow-y-auto">
          <div className="p-6">
            <div key={activeTab} className="animate-fade-in">
              {activeTab === "study-file" && <StudyFileTab />}
              {activeTab === "multiple-choice" && <MultipleChoiceTab />}
              {activeTab === "flashcards" && <FlashcardsTab />}
              {activeTab === "notes" && <NotesTab />}
              {activeTab === "summary" && <SummaryTab />}
            </div>
          </div>
        </div>

        {/* Right Column - Stubbly Bot Chat (Full Height, Always Visible) */}
        <div className="w-96 flex-shrink-0 border-l border-gray-100 bg-white flex flex-col">
          <StubblyBot />
        </div>
      </div>
    </div>
  );
}

