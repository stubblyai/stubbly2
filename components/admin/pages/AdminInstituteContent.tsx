"use client";

import { Building2, Upload, BookOpen } from "lucide-react";
import { useState } from "react";

export default function AdminInstituteContent() {
  const [instituteName, setInstituteName] = useState("");
  const [address, setAddress] = useState("");
  const [language, setLanguage] = useState("Language");
  const [timezone, setTimezone] = useState("UTC (GMT+0)");

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Organization Settings</h1>
          <p className="text-gray-500 text-sm">Manage your organization details, policies, and features</p>
        </div>

        {/* Institute Information */}
        <div className="bg-white rounded-xl card-shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Institute Information</h2>
          <p className="text-sm text-gray-500 mb-6">Update your organization's basic information and branding</p>

          {/* Upload Logo */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">Upload Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
                <Building2 className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <button className="px-4 py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload Logo
                </button>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 2MB. Recommended size: 200×200px</p>
              </div>
            </div>
          </div>

          {/* Institute Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Institute Name</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                placeholder="Data Science, Biology, Law..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Address */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Address</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Data Science, Biology, Law..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Default Language */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Default Language</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none"
              >
                <option>Language</option>
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Timezone */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">Timezone</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none"
              >
                <option>UTC (GMT+0)</option>
                <option>EST (GMT-5)</option>
                <option>PST (GMT-8)</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <button className="w-full px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md transition-all">
            Save Changes
          </button>
        </div>

        {/* Privacy & Data Policies */}
        <div className="bg-white rounded-xl card-shadow p-6">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <h2 className="text-lg font-semibold text-gray-900">Privacy & Data Policies</h2>
          </div>
          <p className="text-sm text-gray-500 mb-6">Configure how data and content are shared and stored.</p>

          {/* Content Visibility Rules */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Content Visibility Rules</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none">
                <option>Private - Only visible to creator</option>
                <option>Public - Visible to all</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Data Retention Policy */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Data Retention Policy</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none">
                <option>90 Days</option>
                <option>180 Days</option>
                <option>1 Year</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Annotation Visibility Settings */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-900 mb-2">Annotation Visibility Settings</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none">
                <option>Instructor Only</option>
                <option>All Users</option>
              </select>
              <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Student Privacy Protection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">Student Privacy Protection</label>
            <div className="flex items-center gap-3">
              <button className="w-12 h-6 rounded-full bg-gray-200 relative transition-colors">
                <div className="w-5 h-5 rounded-full bg-white absolute left-0.5 top-0.5 transition-transform"></div>
              </button>
              <span className="text-sm text-gray-600">Hide student names and personal information from other students.</span>
            </div>
          </div>

          <button className="w-full px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md transition-all">
            Save Privacy Settings
          </button>
        </div>
      </div>
    </div>
  );
}

