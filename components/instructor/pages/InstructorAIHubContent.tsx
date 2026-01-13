"use client";

import { FileCheck, FileStack, FileText, Brain, Zap, Bell, User } from "lucide-react";

export default function InstructorAIHubContent() {
  const aiTools = [
    {
      id: 1,
      title: "Quiz Generator",
      description: "Generate quizzes from your course materials",
      icon: FileCheck,
    },
    {
      id: 2,
      title: "Flashcard Generator",
      description: "Create flashcard sets automatically",
      icon: FileStack,
    },
    {
      id: 3,
      title: "Smart Summaries",
      description: "Generate concise summaries of documents",
      icon: FileText,
    },
    {
      id: 4,
      title: "Concept Coach",
      description: "AI-powered tutoring for specific concepts",
      icon: Brain,
    },
  ];

  return (
    <div className="p-6 overflow-y-auto min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">AI Hub</h1>
            <p className="text-gray-500 text-sm">Create educational content powered by AI</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* AI Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {aiTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className="bg-white rounded-xl card-shadow p-6 hover:card-shadow-hover transition-all duration-200 cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{tool.title}</h3>
                    <p className="text-sm text-gray-500">{tool.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI-Powered Learning Info Section */}
        <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-xl card-shadow p-8 border border-primary-100/50">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary-500 flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Learning</h3>
              <p className="text-gray-700 mb-4">
                All generated content is based on your course materials and can be customized to fit your teaching style. Content is automatically indexed for AI processing when you upload materials.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Generate content from PDFs, slides, and documents</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Customize difficulty level and question types</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Assign to students or cohorts instantly</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>Track student performance and mastery</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

