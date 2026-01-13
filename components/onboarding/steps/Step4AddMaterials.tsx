"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, FileText, X } from "lucide-react";

interface Step4AddMaterialsProps {
  formData: any;
  setFormData: (data: any) => void;
}

export default function Step4AddMaterials({ formData, setFormData }: Step4AddMaterialsProps) {
  const [isDragging, setIsDragging] = useState(false);
  // Initialize files as empty array - will sync with formData.materials if it exists and is valid
  const [files, setFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync local state with formData when component mounts or formData.materials changes
  // This preserves uploaded files when navigating back to this step
  useEffect(() => {
    if (formData.materials && Array.isArray(formData.materials) && formData.materials.length > 0) {
      setFiles(formData.materials);
    }
  }, []); // Only run on mount - formData.materials is managed by this component

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      const newFiles = droppedFiles.map((f) => f.name);
      const updatedFiles = [...files, ...newFiles];
      setFiles(updatedFiles);
      setFormData({ ...formData, materials: updatedFiles });
    }
  };

  const handleFileSelect = () => {
    // Only trigger the file input click - do NOT update state here
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only update state when files are actually selected in onChange
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles).map((f) => f.name);
      const updatedFiles = [...files, ...newFiles];
      setFiles(updatedFiles);
      setFormData({ ...formData, materials: updatedFiles });
    }
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const handleRemoveFile = (fileName: string) => {
    const updatedFiles = files.filter((f) => f !== fileName);
    setFiles(updatedFiles);
    setFormData({ ...formData, materials: updatedFiles });
  };

  return (
    <div className="bg-white rounded-xl card-shadow p-8 animate-slide-up">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.txt,.md,.pptx,.ppt"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
          <Upload className="w-5 h-5 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Add Materials</h1>
      </div>
      <p className="text-gray-500 mb-8">
        Upload your study materials or use existing documents
      </p>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
          isDragging
            ? "border-primary-500 bg-primary-50"
            : "border-gray-300 hover:border-primary-300 hover:bg-gray-50"
        }`}
      >
        <Upload className="w-16 h-16 text-primary-500 mx-auto mb-4" />
        <p className="text-gray-700 mb-2">
          Drop your file down here or <button onClick={handleFileSelect} className="text-primary-500 font-semibold hover:underline">browse</button>
        </p>
        <p className="text-gray-400 text-sm mb-4">Upload your file here</p>
        <p className="text-gray-300 text-xs">Pick a file up to 2MB.</p>
      </div>

      {files.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Uploaded Files</h3>
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-slide-up"
            >
              <FileText className="w-5 h-5 text-primary-500" />
              <span className="flex-1 text-sm text-gray-700">{file}</span>
              <button
                onClick={() => handleRemoveFile(file)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

