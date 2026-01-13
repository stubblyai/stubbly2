"use client";

import { BookOpen } from "lucide-react";

// Dummy summary text
const summaryText = `
This project provides a comprehensive overview of artificial intelligence and machine learning fundamentals. The materials cover key concepts including neural networks, deep learning architectures, and practical applications in data science.

The study materials are organized into several key sections, each focusing on different aspects of AI and machine learning. Students will learn about the theoretical foundations as well as practical implementation techniques using modern programming languages and frameworks.

The content is designed to build knowledge progressively, starting with basic concepts and gradually moving to more advanced topics. Each section includes examples, case studies, and exercises to reinforce learning.

Throughout the project, emphasis is placed on understanding the underlying principles rather than just memorizing facts. This approach ensures that students develop a deep, meaningful understanding of the subject matter that can be applied in real-world scenarios.

The materials also include recent developments in the field, keeping students up-to-date with the latest trends and technologies. This ensures that the learning experience remains relevant and applicable to current industry practices.
`.trim();

export default function SummaryTab() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl card-shadow p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Project Summary</h2>
        </div>
        
        <div className="prose max-w-none">
          {summaryText.split('\n\n').map((paragraph, index) => (
            <div key={index} className="mb-4 group">
              <p className="text-gray-700 leading-relaxed">{paragraph}</p>
              <button className="mt-2 text-primary-500 text-sm font-medium hover:underline opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                Explain more
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

