"use client";

import { useState } from "react";
import { FileText } from "lucide-react";

// Dummy file data
const files = [
  { id: 1, name: "Introduction to AI.pdf", size: "2.4 MB", date: "2024-03-15" },
  { id: 2, name: "Machine Learning Basics.pdf", size: "1.8 MB", date: "2024-03-14" },
  { id: 3, name: "Neural Networks.pdf", size: "3.2 MB", date: "2024-03-13" },
  { id: 4, name: "Deep Learning Guide.pdf", size: "2.1 MB", date: "2024-03-12" },
  { id: 5, name: "Data Science Fundamentals.pdf", size: "1.5 MB", date: "2024-03-11" },
  { id: 6, name: "Python for AI.pdf", size: "2.9 MB", date: "2024-03-10" },
  { id: 7, name: "Statistics Review.pdf", size: "1.2 MB", date: "2024-03-09" },
  { id: 8, name: "Linear Algebra.pdf", size: "2.7 MB", date: "2024-03-08" },
  { id: 9, name: "Calculus Basics.pdf", size: "1.9 MB", date: "2024-03-07" },
  { id: 10, name: "Research Paper.pdf", size: "4.1 MB", date: "2024-03-06" },
  { id: 11, name: "Case Study.pdf", size: "2.3 MB", date: "2024-03-05" },
  { id: 12, name: "Summary Notes.pdf", size: "0.8 MB", date: "2024-03-04" },
];

export default function StudyFileTab() {
  const [selectedFile, setSelectedFile] = useState<number | null>(1);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">All Project Files</h2>
      
      {files.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No files uploaded yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {files.map((file) => (
            <div
              key={file.id}
              onClick={() => setSelectedFile(file.id)}
              className={`bg-white rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] ${
                selectedFile === file.id
                  ? "border-primary-500 bg-primary-50/30"
                  : "border-gray-200 hover:border-primary-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-primary-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-gray-900 mb-1 truncate">{file.name}</h3>
                  <p className="text-xs text-gray-500">{file.size} • {file.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

