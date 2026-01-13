"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Filter, Search, FolderOpen, MoreVertical, Sparkles, PlayCircle, Check, Trash2, X, BookOpen } from "lucide-react";
import { getUserProjects, deleteProject } from "@/app/actions/projects";
import { useAuth } from "@/contexts/AuthContext";
import EmptyState from "@/components/EmptyState";

interface Project {
  id: string;
  name: string;
  letter: string;
  projectColor: string;
  status: string;
  description: string;
  progress: number;
  mcqs: number;
  score: number;
  flashcards: number;
  lastActive?: string;
}

export default function LibraryContent() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { profile, loading: authLoading } = useAuth();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [deleteModalProjectId, setDeleteModalProjectId] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});
  
  // Search, filter, and sort state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "finished">("all");
  const [sortOption, setSortOption] = useState<"newest" | "oldest" | "alphabetical">("newest");
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const filterDropdownRef = useRef<HTMLDivElement | null>(null);
  const sortDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      if (authLoading) return;
      
      setLoading(true);
      try {
        const result = await getUserProjects();
        if (result.success && result.data) {
          // Transform database projects to component format
          const transformed = result.data.map((p: any) => ({
            id: p.id,
            name: p.name,
            letter: p.name[0].toUpperCase(),
            projectColor: "red", // Default color
            status: p.status,
            description: p.description || "",
            progress: 0, // TODO: Calculate from actual progress
            mcqs: 0, // TODO: Calculate from actual data
            score: 0, // TODO: Calculate from actual data
            flashcards: 0, // TODO: Calculate from actual data
            lastActive: p.updated_at ? new Date(p.updated_at).toLocaleDateString() : undefined,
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
  }, [authLoading]);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdownId !== null) {
        const dropdownElement = dropdownRefs.current[openDropdownId];
        if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
          setOpenDropdownId(null);
        }
      }
      
      if (showFilterDropdown && filterDropdownRef.current && !filterDropdownRef.current.contains(event.target as Node)) {
        setShowFilterDropdown(false);
      }
      
      if (showSortDropdown && sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setShowSortDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdownId, showFilterDropdown, showSortDropdown]);
  
  // Filter and sort projects
  const filteredAndSortedProjects = projects
    .filter((project) => {
      // Status filter
      if (statusFilter !== "all" && project.status !== statusFilter) {
        return false;
      }
      
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        return (
          project.name.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query)
        );
      }
      
      return true;
    })
    .sort((a, b) => {
      if (sortOption === "newest") {
        // Sort by creation date (newest first) - projects are already sorted by created_at DESC from API
        return 0; // Keep API order
      } else if (sortOption === "oldest") {
        // Reverse for oldest first
        return 0; // TODO: Add created_at field to Project interface and sort by it
      } else if (sortOption === "alphabetical") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  const handleDeleteProject = async (projectId: string) => {
    try {
      const result = await deleteProject(projectId);
      if (result.success) {
        setProjects((prev) => prev.filter((p) => p.id !== projectId));
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    } finally {
      setDeleteModalProjectId(null);
      setOpenDropdownId(null);
      delete dropdownRefs.current[projectId];
    }
  };

  // Helper function to get color classes based on projectColor (only for left border, avatar, and progress bar)
  const getColorClasses = (projectColor: string) => {
    const colorMap: Record<string, { bg: string; border: string; gradientFrom: string; gradientTo: string }> = {
      red: {
        bg: "bg-red-500",
        border: "border-red-500",
        gradientFrom: "from-red-500",
        gradientTo: "to-red-400",
      },
      blue: {
        bg: "bg-blue-500",
        border: "border-blue-500",
        gradientFrom: "from-blue-500",
        gradientTo: "to-blue-400",
      },
      green: {
        bg: "bg-green-500",
        border: "border-green-500",
        gradientFrom: "from-green-500",
        gradientTo: "to-green-400",
      },
      purple: {
        bg: "bg-purple-500",
        border: "border-purple-500",
        gradientFrom: "from-purple-500",
        gradientTo: "to-purple-400",
      },
    };
    return colorMap[projectColor] || colorMap.red;
  };

  // Helper function to get status badge (reused from StudyBuddyContent - colors are independent of project color)
  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    
    if (statusLower === "new") {
      return (
        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          new
        </span>
      );
    } else if (statusLower === "active") {
      return (
        <span className="px-2 py-0.5 bg-green-50 text-green-600 text-xs font-medium rounded-full flex items-center gap-1">
          <PlayCircle className="w-3 h-3" />
          active
        </span>
      );
    } else if (statusLower === "finished") {
      return (
        <span className="px-2 py-0.5 bg-yellow-50 text-yellow-600 text-xs font-medium rounded-full flex items-center gap-1">
          <Check className="w-3 h-3" />
          finished
        </span>
      );
    }
    
    return null;
  };

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Study Projects</h1>
            <p className="text-gray-500 text-sm">Manage your learning materials and track progress.</p>
          </div>
          <button 
            type="button"
            onClick={() => {
              router.push("/");
            }}
            className="px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
          >
            + New Project
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6">
          <button 
            type="button"
            onClick={() => {
              router.push("/");
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all active:scale-[0.98]"
          >
            <Plus className="w-3.5 h-3.5" />
            Add New Project
          </button>
          <div className="relative" ref={filterDropdownRef}>
            <button
              onClick={() => {
                setShowFilterDropdown(!showFilterDropdown);
                setShowSortDropdown(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-100 rounded-lg text-sm font-medium hover:bg-gray-50/50 transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              Filter
            </button>
            {showFilterDropdown && (
              <div className="absolute left-0 top-10 bg-white border border-gray-100 rounded-lg shadow-lg z-20 min-w-[120px] animate-fade-in">
                <button
                  onClick={() => {
                    setStatusFilter("all");
                    setShowFilterDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    statusFilter === "all" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => {
                    setStatusFilter("active");
                    setShowFilterDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    statusFilter === "active" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => {
                    setStatusFilter("finished");
                    setShowFilterDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors rounded-b-lg ${
                    statusFilter === "finished" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  Finished
                </button>
              </div>
            )}
          </div>
          <div className="relative" ref={sortDropdownRef}>
            <button
              onClick={() => {
                setShowSortDropdown(!showSortDropdown);
                setShowFilterDropdown(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-100 rounded-lg text-sm font-medium hover:bg-gray-50/50 transition-colors"
            >
              Sort by
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showSortDropdown && (
              <div className="absolute left-0 top-10 bg-white border border-gray-100 rounded-lg shadow-lg z-20 min-w-[140px] animate-fade-in">
                <button
                  onClick={() => {
                    setSortOption("newest");
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    sortOption === "newest" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  Newest
                </button>
                <button
                  onClick={() => {
                    setSortOption("oldest");
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    sortOption === "oldest" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  Oldest
                </button>
                <button
                  onClick={() => {
                    setSortOption("alphabetical");
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors rounded-b-lg ${
                    sortOption === "alphabetical" ? "text-primary-600 font-medium" : "text-gray-700"
                  }`}
                >
                  Alphabetical (A–Z)
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-white border border-gray-100 rounded-lg">
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-xs"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading projects...</div>
        ) : filteredAndSortedProjects.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No Projects Yet"
            description={
              profile?.role === "instructor"
                ? "Create your first project to organize study materials for your students."
                : "Create your first project to start organizing your study materials. Upload documents and let AI help you learn."
            }
            action={{
              label: "Create New Project",
              onClick: () => router.push("/"),
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAndSortedProjects.map((project) => {
            const colors = getColorClasses(project.projectColor);
            return (
              <div
                key={project.id}
                className={`bg-white rounded-xl card-shadow p-4 hover:card-shadow-hover hover:scale-[1.02] hover:-translate-y-1 transition-all duration-200 cursor-pointer relative overflow-hidden border-l-4 ${colors.border} flex flex-col`}
              >
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                        {project.letter}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <h3 className="font-bold text-sm text-gray-900">{project.name}</h3>
                          {getStatusBadge(project.status)}
                        </div>
                      </div>
                    </div>
                    <div 
                      className="relative" 
                      ref={(el) => {
                        if (el) {
                          dropdownRefs.current[project.id] = el;
                        }
                      }}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdownId(openDropdownId === project.id ? null : project.id);
                        }}
                        className="text-gray-300 hover:text-gray-500 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {openDropdownId === project.id && (
                        <div className="absolute right-0 top-6 bg-white border border-gray-100 rounded-lg shadow-lg z-10 min-w-[140px] animate-fade-in">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteModalProjectId(project.id);
                              setOpenDropdownId(null);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete project
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{project.description}</p>

                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-gray-500">Progress</span>
                      <span className="text-xs font-medium text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo} h-1.5 rounded-full transition-all`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-5 mb-3">
                    <div>
                      <span className="text-xs text-gray-400">MCQs</span>
                      <p className="text-xs font-semibold text-gray-900">{project.mcqs}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Score</span>
                      <p className="text-xs font-semibold text-gray-900">{project.score}%</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Flashcards</span>
                      <p className="text-xs font-semibold text-gray-900">{project.flashcards}</p>
                    </div>
                  </div>

                  <div className="h-4 mb-3">
                    {project.lastActive && (
                      <p className="text-xs text-gray-300">Last active: {project.lastActive}</p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => router.push(`/project/${project.id}`)}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 hover:scale-[1.02] transition-all active:scale-[0.98] mt-auto"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  Open Project
                </button>
              </div>
            );
          })}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalProjectId !== null && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl card-shadow-lg p-6 w-full max-w-md animate-slide-up">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Delete Project</h2>
              <p className="text-sm text-gray-600">
                Are you sure you want to delete this project?
              </p>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={() => setDeleteModalProjectId(null)}
                className="flex-1 px-3 py-2 border border-gray-100 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50/50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteProject(deleteModalProjectId)}
                className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 hover:shadow-md transition-all active:scale-[0.98]"
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

