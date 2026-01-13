"use client";

import { Flag, Users, Brain, TrendingUp } from "lucide-react";
import { Check } from "lucide-react";

export default function AdminBillingContent() {
  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Finance & Billing System</h1>
            <p className="text-gray-500 text-sm">Monitor revenue, subscriptions, and billing</p>
          </div>
          <button className="px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Flag className="w-4 h-4" />
            View Flagged Content
          </button>
        </div>

        {/* Subscription Overview */}
        <div className="bg-white rounded-xl card-shadow p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Finance & Billing System</h2>
              <p className="text-sm text-gray-500">Monitor revenue, subscriptions, and billing</p>
            </div>
            <span className="px-3 py-1 bg-primary-500 text-white rounded-full text-xs font-semibold">PRO</span>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Monthly Cost</p>
              <p className="text-2xl font-bold text-gray-900">$299</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Seats Allowed</p>
              <p className="text-2xl font-bold text-gray-900">50</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Billing Cycle</p>
              <p className="text-2xl font-bold text-gray-900">Monthly</p>
            </div>
          </div>

          {/* Features Included */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Features Included</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                "Up to 50 users",
                "Enhanced flashcards",
                "Multi-doc AI summaries",
                "Instructor collaboration",
                "Advanced AI tools",
                "Advanced analytics",
                "Priority support",
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary-600" />
                  </div>
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Usage Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Seat Usage */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-gray-900">Seat Usage</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">Total seats (subscription quota)</p>
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-gray-900">28 Used</span>
                <span className="text-sm text-gray-500">22 Available</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: "56%" }}
                />
              </div>
            </div>
            
            <button className="w-full px-4 py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
              Manage Users
            </button>
          </div>

          {/* AI Usage */}
          <div className="bg-white rounded-xl card-shadow p-6">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-gray-900">AI Usage</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">AI features usage this month</p>
            
            <div className="space-y-2 mb-4">
              {[1, 2, 3, 4].map((idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary-600" />
                  </div>
                  <span className="text-sm text-gray-700">Advanced AI tools</span>
                </div>
              ))}
            </div>
            
            <button className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2">
              <TrendingUp className="w-4 h-4" />
              23% increase from last month
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

