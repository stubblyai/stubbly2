"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { Upload, FileText, Image as ImageIcon, Presentation, Plus, FolderOpen, Eye, X, Check, Sparkles, PlayCircle, BookOpen } from "lucide-react";
import ProjectModal from "@/components/ProjectModal";
import EmptyState from "@/components/EmptyState";
import { useAuth } from "@/contexts/AuthContext";

interface UploadedFile {
  id: string;
  file: File;
}

export default function StudyBuddyContent() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const lottieRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { getUserProjects } = await import("@/app/actions/projects");
        const result = await getUserProjects();
        if (result.success && result.data) {
          // Transform to include tags if available
          const transformed = result.data.map((p: any) => ({
            ...p,
            tags: p.tags || [],
            color: "red", // Default color
          }));
          setProjects(transformed);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProjects();
  }, []);

  useEffect(() => {
    const createLottieElement = async () => {
      if (!lottieRef.current || lottieRef.current.querySelector("dotlottie-wc")) {
        return;
      }

      try {
        // Wait for custom element to be defined
        if (!customElements.get("dotlottie-wc")) {
          await customElements.whenDefined("dotlottie-wc");
        }

        // Use innerHTML approach for better compatibility
        lottieRef.current.innerHTML = `
          <dotlottie-wc
            src="https://lottie.host/88b27e4f-ab6b-4490-b0ce-08c944ec0336/u1B6GKDWbw.lottie"
            style="width: 100px; height: 100px"
            autoplay
            loop
          ></dotlottie-wc>
        `;
      } catch (error) {
        console.error("Error creating lottie element:", error);
        // Retry after a delay
        setTimeout(() => {
          createLottieElement();
        }, 500);
      }
    };

    // Wait for script to load, then create element
    const checkAndCreate = () => {
      if (customElements.get("dotlottie-wc")) {
        createLottieElement();
      } else {
        // Poll for custom element
        const interval = setInterval(() => {
          if (customElements.get("dotlottie-wc")) {
            clearInterval(interval);
            createLottieElement();
          }
        }, 100);

        // Stop polling after 5 seconds
        setTimeout(() => clearInterval(interval), 5000);
      }
    };

    // Start checking after a short delay to ensure script has loaded
    const timeout = setTimeout(checkAndCreate, 200);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  const getFileIcon = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    const type = file.type.toLowerCase();
    
    if (type.startsWith('image/')) {
      return ImageIcon;
    }
    if (extension === 'ppt' || extension === 'pptx' || type.includes('presentation')) {
      return Presentation;
    }
    return FileText;
  };

  const addFiles = (files: FileList) => {
    const newFiles: UploadedFile[] = Array.from(files).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
    }));
    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      addFiles(files);
      // Reset input so same file can be selected again
      e.target.value = "";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      addFiles(files);
    }
  };

  return (
    <div className="flex h-screen">
      <Script
        src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js"
        strategy="afterInteractive"
        type="module"
      />
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.pptx,image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto flex items-center justify-center">
        {/* Hero Section */}
        <div className="max-w-4xl w-full">
          <div className="text-center mb-6">
            <div ref={lottieRef} className="w-[100px] h-[100px] mx-auto mb-4 flex items-center justify-center"></div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Stubbly AI Tutor – Smart Learning, Faster Progress
            </h1>
            <p className="text-gray-500 text-sm">
              Upload a document or type in your lecture details to begin learning
            </p>
          </div>

          {/* Upload Card */}
          <div className="bg-white rounded-xl card-shadow p-6 mb-8">
            {uploadedFiles.length === 0 ? (
              <div 
                className="border border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-primary-300 transition-colors"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <Upload className="w-10 h-10 text-primary-500 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900 mb-1.5">
                  Click to Upload or Drag & Drop
                </h3>
                <p className="text-gray-400 text-sm mb-5">
                  Supports PDF, DOC, DOCX, PPTX or Image (max 500MB)
                </p>
                
                {/* File Type Icons */}
                <div className="flex justify-center gap-6 mb-5">
                  <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-primary-100">
                      <FileText className="w-5 h-5 text-primary-500 transition-transform group-hover:scale-110" />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">Documents</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-primary-100">
                      <ImageIcon className="w-5 h-5 text-primary-500 transition-transform group-hover:scale-110" />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">Images</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-primary-100">
                      <Presentation className="w-5 h-5 text-primary-500 transition-transform group-hover:scale-110" />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">Presentations</span>
                  </div>
                </div>

                <button
                  onClick={handleFileSelect}
                  className="bg-gradient-to-b from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-[0.95]"
                >
                  Choose Files
                </button>
              </div>
            ) : (
              <div 
                className="border border-gray-100 rounded-lg p-4"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Uploaded Files ({uploadedFiles.length})
                  </h3>
                  <button
                    onClick={handleFileSelect}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-primary-500 text-sm font-medium hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add more files
                  </button>
                </div>
                
                <div className="space-y-2">
                  {uploadedFiles.map((uploadedFile) => {
                    const Icon = getFileIcon(uploadedFile.file);
                    return (
                      <div
                        key={uploadedFile.id}
                        className="flex items-center gap-3 p-2.5 border border-gray-100 rounded-lg hover:bg-gray-50/50 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-primary-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{uploadedFile.file.name}</p>
                          <p className="text-xs text-gray-400">
                            {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          onClick={() => removeFile(uploadedFile.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Text Input */}
          <div className="bg-white rounded-xl card-shadow p-4">
            <div className="relative">
              <textarea
                placeholder="Type in study materials details..."
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none text-sm"
                rows={3}
                onChange={(e) => setCharCount(e.target.value.length)}
                style={{ paddingBottom: '2.5rem', paddingRight: '5rem' }}
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-3">
                <div className="text-xs text-gray-400">
                  {charCount}/3,000
                </div>
                <button className="bg-gradient-to-b from-primary-500 to-primary-600 text-white p-3 rounded-lg hover:shadow-md hover:scale-110 transition-all active:scale-[0.95]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Projects */}
      <div className="w-72 bg-white border-l border-gray-100 p-5 overflow-y-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center">
              <FolderOpen className="w-4 h-4 text-primary-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
          </div>
          
          {loading ? (
            <div className="text-center py-8 text-gray-400 text-sm">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-gray-400 mb-3">No projects yet</p>
              <button
                onClick={() => setShowModal(true)}
                className="text-xs text-primary-500 hover:text-primary-600 font-medium"
              >
                Create your first project
              </button>
            </div>
          ) : (
            projects.map((project) => {
              const colorClass = "bg-primary-500"; // Default color
              
              // Status badge styling
              const getStatusBadge = () => {
                const status = (project.status || "active").toLowerCase();
                
                if (status === "new") {
                  return (
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      new
                    </span>
                  );
                } else if (status === "active") {
                  return (
                    <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs font-medium rounded-full flex items-center gap-1">
                      <PlayCircle className="w-3 h-3" />
                      active
                    </span>
                  );
                } else if (status === "finished") {
                  return (
                    <span className="px-2 py-0.5 bg-yellow-50 text-yellow-600 text-xs font-medium rounded-full flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      finished
                    </span>
                  );
                }
                
                return (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                    {status}
                  </span>
                );
              };
              
              return (
                <div 
                  key={project.id} 
                  onClick={() => router.push(`/project/${project.id}`)}
                  className="mb-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm hover:scale-[1.01] transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${colorClass} flex-shrink-0`}></div>
                      <span className="font-medium text-sm text-gray-900">{project.name}</span>
                    </div>
                    {getStatusBadge()}
                  </div>
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="text-xs text-gray-400">
                          {tag}
                          {idx < project.tags.length - 1 && ","}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {showModal && <ProjectModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

