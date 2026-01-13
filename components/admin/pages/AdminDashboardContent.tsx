"use client";

import { Users, Building2, Plus } from "lucide-react";

export default function AdminDashboardContent() {
  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Overview of your Stubbly platform</p>
          </div>
          <button className="px-4 py-2.5 bg-primary-500 text-white rounded-lg text-sm font-medium hover:bg-primary-600 hover:shadow-md hover:scale-105 transition-all active:scale-[0.95] flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Invite User
          </button>
        </div>

        {/* Seat Usage Card */}
        <div className="bg-white rounded-xl card-shadow p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-5 h-5 text-primary-500" />
                <h2 className="text-lg font-semibold text-gray-900">Seat Usage</h2>
              </div>
              <p className="text-sm text-gray-500">Total seats (subscription quota)</p>
            </div>
            <Building2 className="w-8 h-8 text-gray-300" />
          </div>
          
          <div className="mb-6">
            <div className="text-3xl font-bold text-gray-900 mb-2">28 Used</div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "56%" }}
              />
            </div>
            <p className="text-sm text-gray-600 mb-4">56% of subscription quota</p>
            
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Total seats</p>
                <p className="text-lg font-semibold text-gray-900">50</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Used Seats</p>
                <p className="text-lg font-semibold text-primary-600">28</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Available</p>
                <p className="text-lg font-semibold text-green-600">22</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Total Users */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Total Users</h2>
            
            {/* Activity Heatmap */}
            <div className="mb-6">
              <div className="h-48 flex items-end justify-between gap-2 mb-4">
                {[45, 60, 75, 90, 105, 120].map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-300 hover:opacity-80"
                    style={{ height: `${(height / 120) * 100}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
                <span>Week 5</span>
                <span>Week 6</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm font-medium text-gray-900 mb-1">Active Instructors</p>
              <p className="text-2xl font-bold text-gray-900">28</p>
            </div>
          </div>

          {/* Institute Adoption Growth */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Institute Adoption Growth</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Active Courses</p>
                  <p className="text-2xl font-bold text-gray-900">24</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Documents Uploaded</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Quiz Activity</p>
                  <p className="text-2xl font-bold text-gray-900">842</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

