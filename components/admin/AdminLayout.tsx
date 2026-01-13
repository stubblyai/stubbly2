"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "./AdminSidebar";
import AdminDashboard from "./AdminDashboard";
import { Bell, User } from "lucide-react";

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

export default function AdminLayout() {
  const router = useRouter();
  const pathname = usePathname();
  
  // Map pathname to section
  const getSectionFromPath = (path: string): AdminSection => {
    if (path === "/admin" || path === "/admin/") return "dashboard";
    if (path.startsWith("/admin/institute")) return "institute";
    if (path.startsWith("/admin/users")) return "users";
    if (path.startsWith("/admin/content")) return "content";
    if (path.startsWith("/admin/billing")) return "billing";
    if (path.startsWith("/admin/integrations")) return "integrations";
    if (path.startsWith("/admin/switch-org")) return "switch-org";
    if (path.startsWith("/admin/gdpr")) return "gdpr";
    if (path.startsWith("/admin/logs")) return "logs";
    if (path.startsWith("/admin/settings")) return "settings";
    if (path.startsWith("/admin/help")) return "help";
    return "dashboard";
  };

  const [activeSection, setActiveSection] = useState<AdminSection>(getSectionFromPath(pathname));

  // Update active section when pathname changes
  useEffect(() => {
    setActiveSection(getSectionFromPath(pathname));
  }, [pathname]);

  const handleSectionChange = (section: AdminSection) => {
    setActiveSection(section);
    // Navigate to the corresponding route
    const routes: Record<AdminSection, string> = {
      dashboard: "/admin",
      institute: "/admin/institute",
      users: "/admin/users",
      content: "/admin/content",
      billing: "/admin/billing",
      integrations: "/admin/integrations",
      "switch-org": "/admin/switch-org",
      gdpr: "/admin/gdpr",
      logs: "/admin/logs",
      settings: "/admin/settings",
      help: "/admin/help",
    };
    router.push(routes[section]);
  };

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      <AdminSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
      <main className="flex-1 ml-64 relative">
        {/* Top Header */}
        <div className="fixed top-0 right-0 left-64 bg-white border-b border-gray-200 z-20 px-6 py-4 flex items-center justify-end gap-4">
          <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
        </div>
        
        {/* Main Content */}
        <div className="pt-16">
          <AdminDashboard activeSection={activeSection} />
        </div>
      </main>
    </div>
  );
}

