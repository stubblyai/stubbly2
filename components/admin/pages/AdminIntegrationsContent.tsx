"use client";

import { Link2 } from "lucide-react";

export default function AdminIntegrationsContent() {
  return (
    <div className="p-8 overflow-y-auto min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-100 flex items-center justify-center">
            <Link2 className="w-12 h-12 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Integrations Management</h1>
          <p className="text-gray-600 text-lg">Coming soon...</p>
        </div>
      </div>
    </div>
  );
}

