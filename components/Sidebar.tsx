"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import {
  Brain,
  Calendar,
  BookOpen,
  BarChart3,
  GraduationCap,
  Settings,
  HelpCircle,
  User,
} from "lucide-react";
import AtomIcon from "./AtomIcon";
import GradientIconWrapper from "./GradientIconWrapper";

type Section = 
  | "study-buddy"
  | "ai-tutor"
  | "study-plan"
  | "library"
  | "progress"
  | "instructors"
  | "settings"
  | "help";

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

const mainNavigationItems: Array<{ name: string; section: Section; icon: any }> = [
  { name: "Study Buddy", section: "study-buddy", icon: AtomIcon },
  { name: "AI Tutor", section: "ai-tutor", icon: Brain },
  { name: "Study Plan", section: "study-plan", icon: Calendar },
  { name: "Library", section: "library", icon: BookOpen },
  { name: "Progress", section: "progress", icon: BarChart3 },
  { name: "My Instructors", section: "instructors", icon: GraduationCap },
];

const utilityNavigationItems: Array<{ name: string; section: Section; icon: any }> = [
  { name: "Settings", section: "settings", icon: Settings },
  { name: "Help", section: "help", icon: HelpCircle },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const gradientId = useMemo(() => 'sidebar-gradient', []);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string>("Ognjen Maksimovic");
  const [avatarError, setAvatarError] = useState(false);
  const [hasInstitution, setHasInstitution] = useState(false);

  useEffect(() => {
    // Load avatar, full name, and institution from localStorage (client-side only)
    if (typeof window !== 'undefined') {
      const savedAvatar = localStorage.getItem("onboarding-avatar");
      const savedFullName = localStorage.getItem("onboarding-fullName");
      const userInstitution = localStorage.getItem("user-institution");
      
      if (savedAvatar) {
        setAvatar(savedAvatar);
      }
      if (savedFullName) {
        setFullName(savedFullName);
      }
      if (userInstitution) {
        setHasInstitution(true);
      }
    }
  }, []);

  return (
    <>
      {/* Global SVG Gradient Definitions */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <linearGradient id={`${gradientId}-active`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#510DEA" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
          <linearGradient id={`${gradientId}-inactive`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(81, 13, 234, 0.5)" />
            <stop offset="50%" stopColor="rgba(236, 72, 153, 0.5)" />
            <stop offset="100%" stopColor="rgba(249, 115, 22, 0.5)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 flex flex-col z-10">
        {/* Logo */}
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center">
            <Image
              src="/stubbly-logo.png"
              alt="Stubbly.ai"
              width={120}
              height={28}
              className="h-7 w-auto"
              priority
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {mainNavigationItems.filter((item) => {
            // Hide "My Instructors" if user has no institution
            if (item.section === "instructors" && !hasInstitution) {
              return false;
            }
            return true;
          }).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.section;
            
            return (
              <button
                key={item.name}
                onClick={() => onSectionChange(item.section)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                  isActive
                    ? "bg-primary-50 shadow-sm"
                    : "text-gray-600 hover:bg-gray-50/50 hover:text-gray-900"
                }`}
              >
                {item.name === "Study Buddy" ? (
                  <AtomIcon 
                    className={`w-4 h-4 transition-transform ${isActive ? "scale-110" : ""}`}
                    strokeGradientId={`${gradientId}-${isActive ? 'active' : 'inactive'}`}
                  />
                ) : (
                  <GradientIconWrapper
                    gradientId={gradientId}
                    isActive={isActive}
                    className="w-4 h-4 relative"
                  >
                    <Icon className={`w-4 h-4 transition-transform ${isActive ? "scale-110" : ""}`} />
                  </GradientIconWrapper>
                )}
                <span className="text-sm font-medium">{item.name}</span>
              </button>
            );
          })}
          
          <div className="pt-3 mt-3 border-t border-gray-100">
            {utilityNavigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.section;
              
              return (
                <button
                  key={item.name}
                  onClick={() => onSectionChange(item.section)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                    isActive
                      ? "bg-primary-50 shadow-sm"
                      : "text-gray-600 hover:bg-gray-50/50 hover:text-gray-900"
                  }`}
                >
                  <GradientIconWrapper
                    gradientId={gradientId}
                    isActive={isActive}
                    className="w-4 h-4 relative"
                  >
                    <Icon className={`w-4 h-4 transition-transform ${isActive ? "scale-110" : ""}`} />
                  </GradientIconWrapper>
                  <span className="text-sm font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-3 border-t border-gray-100">
          <div className="bg-primary-500 rounded-xl p-3 flex items-center gap-2.5">
            {avatar && !avatarError ? (
              <Image
                src={avatar}
                alt="User avatar"
                width={38}
                height={38}
                className="w-[38px] h-[38px] rounded-[50%] object-cover flex-shrink-0"
                style={{ borderRadius: '50%' }}
                onError={() => setAvatarError(true)}
              />
            ) : (
              <div className="w-[38px] h-[38px] rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-white" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-xs truncate">{fullName}</p>
              <p className="text-white/70 text-xs">Student</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
