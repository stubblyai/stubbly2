"use client";

import AdminDashboardContent from "./pages/AdminDashboardContent";
import AdminInstituteContent from "./pages/AdminInstituteContent";
import AdminUsersContent from "./pages/AdminUsersContent";
import AdminContentContent from "./pages/AdminContentContent";
import AdminBillingContent from "./pages/AdminBillingContent";
import AdminIntegrationsContent from "./pages/AdminIntegrationsContent";
import AdminSwitchOrgContent from "./pages/AdminSwitchOrgContent";
import AdminGDPRContent from "./pages/AdminGDPRContent";
import AdminLogsContent from "./pages/AdminLogsContent";
import AdminSettingsContent from "./pages/AdminSettingsContent";
import AdminHelpContent from "./pages/AdminHelpContent";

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

interface AdminDashboardProps {
  activeSection: AdminSection;
}

export default function AdminDashboard({ activeSection }: AdminDashboardProps) {
  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <AdminDashboardContent />;
      case "institute":
        return <AdminInstituteContent />;
      case "users":
        return <AdminUsersContent />;
      case "content":
        return <AdminContentContent />;
      case "billing":
        return <AdminBillingContent />;
      case "integrations":
        return <AdminIntegrationsContent />;
      case "switch-org":
        return <AdminSwitchOrgContent />;
      case "gdpr":
        return <AdminGDPRContent />;
      case "logs":
        return <AdminLogsContent />;
      case "settings":
        return <AdminSettingsContent />;
      case "help":
        return <AdminHelpContent />;
      default:
        return <AdminDashboardContent />;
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

