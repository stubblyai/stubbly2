"use client";

import { useMemo } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  DollarSign,
  Link2,
  RefreshCw,
  Database,
  Globe,
  Settings,
  HelpCircle,
  User,
} from "lucide-react";
import GradientIconWrapper from "../GradientIconWrapper";

type AdminSection = 
  | "dashboard"
  | "institute"
  | "users"
  | "content"
  | "billing"
  | "integrations"
  | "switch-org"
  | "gdpr"
  | "logs"
  | "settings"
  | "help";

interface AdminSidebarProps {
  activeSection: AdminSection;
  onSectionChange: (section: AdminSection) => void;
}

const mainNavigationItems: Array<{ name: string; section: AdminSection; icon: any }> = [
  { name: "Dashboard", section: "dashboard", icon: LayoutDashboard },
  { name: "Institute Management", section: "institute", icon: Building2 },
  { name: "User Management", section: "users", icon: Users },
  { name: "Content & Compliance", section: "content", icon: FileText },
  { name: "Finance & Billing System", section: "billing", icon: DollarSign },
  { name: "Integrations Management", section: "integrations", icon: Link2 },
  { name: "Switch Organization", section: "switch-org", icon: RefreshCw },
  { name: "Data Export & GDPR", section: "gdpr", icon: Database },
  { name: "Global Logs", section: "logs", icon: Globe },
];

const utilityNavigationItems: Array<{ name: string; section: AdminSection; icon: any }> = [
  { name: "Settings", section: "settings", icon: Settings },
  { name: "Help", section: "help", icon: HelpCircle },
];

export default function AdminSidebar({ activeSection, onSectionChange }: AdminSidebarProps) {
  const gradientId = useMemo(() => 'admin-sidebar-gradient', []);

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

      <div className="fixed left-0 top-0 h-full w-64 bg-gray-50 border-r border-gray-200 flex flex-col z-10">
        {/* Logo */}
        <div className="p-5 border-b border-gray-200">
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
          {mainNavigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.section;
            
            return (
              <button
                key={item.name}
                onClick={() => onSectionChange(item.section)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                  isActive
                    ? "bg-primary-50 shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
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
          
          <div className="pt-3 mt-3 border-t border-gray-200">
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
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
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
        <div className="p-3 border-t border-gray-200">
          <div className="bg-primary-500 rounded-xl p-3 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-xs truncate">Ognjen Maksimovic</p>
              <p className="text-white/70 text-xs">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

