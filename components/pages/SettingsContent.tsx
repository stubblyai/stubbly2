"use client";

import { User, Shield, HelpCircle, Mail, Lock, Camera } from "lucide-react";

export default function SettingsContent() {
  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Settings</h1>
            <p className="text-gray-500 text-sm">You can update all user settings here</p>
          </div>
          <button className="px-3 py-1.5 border border-gray-100 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50/50 transition-colors">
            My Details
          </button>
        </div>

        {/* My Profile Section */}
        <div className="bg-white rounded-xl card-shadow p-5 mb-4">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-900">My Profile</h2>
          </div>

          <div className="flex items-start gap-5 mb-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
                <User className="w-10 h-10 text-gray-300" />
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-gradient-to-b from-primary-500 to-primary-600 rounded-full flex items-center justify-center hover:shadow-md transition-all active:scale-[0.98]">
                <Camera className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex gap-2 mb-1.5">
                <button className="px-3 py-1.5 border border-gray-100 rounded-lg text-gray-600 text-sm font-medium hover:bg-gray-50/50 transition-colors">
                  Change photo
                </button>
                <button className="px-3 py-1.5 border border-red-100 rounded-lg text-red-500 text-sm font-medium hover:bg-red-50/50 transition-colors">
                  Remove photo
                </button>
              </div>
              <p className="text-xs text-gray-400">We support PNGs, JPEGs and GIFs under 2MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                First Name
              </label>
              <input
                type="text"
                defaultValue="Gio"
                className="w-full px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                defaultValue="Maksimovic"
                className="w-full px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Date of Birth
              </label>
              <div className="relative">
                <input
                  type="text"
                  defaultValue="12/25/2025"
                  className="w-full px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Education level
              </label>
              <div className="relative">
                <select className="w-full px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 appearance-none bg-white text-sm">
                  <option>High School</option>
                  <option>Undergraduate</option>
                  <option>Graduate</option>
                </select>
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Security Section */}
        <div className="bg-white rounded-xl card-shadow p-5 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-900">Account Security</h2>
          </div>
          <p className="text-gray-500 text-sm mb-4">Manage your login credentials and security preferences</p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Email
              </label>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gray-300" />
                <input
                  type="email"
                  defaultValue="maksimovicognjen31@gmail.com"
                  className="flex-1 px-3 py-2 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Password
              </label>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Lock className="w-4 h-4 text-gray-300" />
                  <span className="text-gray-500 text-sm">Last updated 2 months ago</span>
                </div>
                <button className="px-3 py-1.5 border border-gray-100 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50/50 transition-colors">
                  Change password
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Support Access Section */}
        <div className="bg-white rounded-xl card-shadow p-5">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle className="w-4 h-4 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-900">Support Access</h2>
          </div>
          <p className="text-gray-400 text-sm">Support access settings coming soon...</p>
        </div>
      </div>
    </div>
  );
}

