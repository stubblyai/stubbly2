"use client";

import { Database, Download } from "lucide-react";

export default function AdminGDPRContent() {
  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Data Export & GDPR</h1>
          <p className="text-gray-500 text-sm">Export user data and manage GDPR compliance</p>
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-xl card-shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Export</h2>
          <p className="text-sm text-gray-500 mb-6">Export user data in compliance with GDPR regulations</p>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50/30 transition-all">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-primary-500" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">Export All User Data</p>
                  <p className="text-sm text-gray-500">Complete data export in JSON format</p>
                </div>
              </div>
              <Download className="w-5 h-5 text-gray-400" />
            </button>
            
            <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50/30 transition-all">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-primary-500" />
                <div className="text-left">
                  <p className="font-medium text-gray-900">Export Course Data</p>
                  <p className="text-sm text-gray-500">Export all course-related data</p>
                </div>
              </div>
              <Download className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* GDPR Information */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">GDPR Compliance</h2>
          <div className="space-y-4 text-sm text-gray-600">
            <p>All data exports comply with GDPR regulations. Users have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access their personal data</li>
              <li>Request data deletion</li>
              <li>Export their data in a portable format</li>
              <li>Object to data processing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

