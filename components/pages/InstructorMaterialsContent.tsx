"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, BookOpen, Calendar, FileQuestion, Brain, FileText, Notebook } from "lucide-react";

interface Instructor {
  id: string;
  name: string;
  institute: string;
  avatar: string;
  avatarImage?: string;
}

interface Material {
  id: string;
  title: string;
  description?: string;
  date?: string;
  status?: string;
}

type SectionType = "courses" | "studyPlans" | "quizzes" | "summaries" | "flashcards" | "notes";

// Color mapping for each section type - applies to icon backgrounds, borders, and accents
const sectionColorMap: Record<SectionType, {
  bg: string;
  bgLight: string;
  border: string;
  text: string;
  textLight: string;
  headerIcon: string;
  statusAvailable: { bg: string; text: string };
  statusCompleted: { bg: string; text: string };
}> = {
  courses: {
    bg: "bg-blue-500",
    bgLight: "bg-blue-50",
    border: "border-blue-500",
    text: "text-blue-500",
    textLight: "text-blue-600",
    headerIcon: "text-blue-500",
    statusAvailable: { bg: "bg-blue-50", text: "text-blue-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" }, // Keep green for completed for consistency
  },
  studyPlans: {
    bg: "bg-purple-500",
    bgLight: "bg-purple-50",
    border: "border-purple-500",
    text: "text-purple-500",
    textLight: "text-purple-600",
    headerIcon: "text-purple-500",
    statusAvailable: { bg: "bg-purple-50", text: "text-purple-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" },
  },
  quizzes: {
    bg: "bg-orange-500",
    bgLight: "bg-orange-50",
    border: "border-orange-500",
    text: "text-orange-500",
    textLight: "text-orange-600",
    headerIcon: "text-orange-500",
    statusAvailable: { bg: "bg-orange-50", text: "text-orange-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" },
  },
  summaries: {
    bg: "bg-green-500",
    bgLight: "bg-green-50",
    border: "border-green-500",
    text: "text-green-500",
    textLight: "text-green-600",
    headerIcon: "text-green-500",
    statusAvailable: { bg: "bg-green-50", text: "text-green-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" },
  },
  flashcards: {
    bg: "bg-teal-500",
    bgLight: "bg-teal-50",
    border: "border-teal-500",
    text: "text-teal-500",
    textLight: "text-teal-600",
    headerIcon: "text-teal-500",
    statusAvailable: { bg: "bg-teal-50", text: "text-teal-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" },
  },
  notes: {
    bg: "bg-gray-500",
    bgLight: "bg-gray-50",
    border: "border-gray-500",
    text: "text-gray-500",
    textLight: "text-gray-600",
    headerIcon: "text-gray-500",
    statusAvailable: { bg: "bg-gray-50", text: "text-gray-600" },
    statusCompleted: { bg: "bg-green-50", text: "text-green-600" },
  },
};

// Dummy data - in real app, this would come from props or API
const getInstructorData = (instructorId: string): Instructor | null => {
  const instructors: Record<string, Instructor> = {
    "1": {
      id: "1",
      name: "Dr. Sarah Johnson",
      institute: "Stanford University",
      avatar: "SJ",
      avatarImage: "/instructors/instructor-1.jpg",
    },
    "2": {
      id: "2",
      name: "Prof. Michael Chen",
      institute: "MIT",
      avatar: "MC",
      avatarImage: "/instructors/instructor-2.jpg",
    },
    "3": {
      id: "3",
      name: "Dr. Emily Rodriguez",
      institute: "Harvard University",
      avatar: "ER",
      avatarImage: "/instructors/instructor-3.jpg",
    },
    "4": {
      id: "4",
      name: "Prof. James Wilson",
      institute: "UC Berkeley",
      avatar: "JW",
      avatarImage: "/instructors/instructor-4.jpg",
    },
    "5": {
      id: "5",
      name: "Dr. Lisa Anderson",
      institute: "Yale University",
      avatar: "LA",
      avatarImage: "/instructors/instructor-5.jpg",
    },
    "6": {
      id: "6",
      name: "Prof. David Kim",
      institute: "Princeton University",
      avatar: "DK",
      avatarImage: "/instructors/instructor-6.jpg",
    },
  };

  return instructors[instructorId] || null;
};

const getMaterials = (instructorId: string) => {
  const materials: Record<string, {
    courses: Material[];
    studyPlans: Material[];
    quizzes: Material[];
    summaries: Material[];
    flashcards: Material[];
    notes: Material[];
  }> = {
    "1": {
      courses: [
        { id: "1", title: "Advanced Calculus I", description: "Comprehensive course on derivatives and integrals", date: "Nov 1, 2024" },
        { id: "2", title: "Linear Algebra Fundamentals", description: "Introduction to vectors, matrices, and linear transformations", date: "Oct 15, 2024" },
        { id: "3", title: "Differential Equations", description: "Solving first and second order differential equations", date: "Oct 5, 2024" },
      ],
      studyPlans: [
        { id: "1", title: "Calculus Mastery Plan", description: "12-week comprehensive study plan", date: "Nov 5, 2024" },
        { id: "2", title: "Linear Algebra Review", description: "8-week review course", date: "Oct 20, 2024" },
      ],
      quizzes: [
        { id: "1", title: "Derivatives Quiz", description: "Test your understanding of derivatives", date: "Nov 10, 2024", status: "Available" },
        { id: "2", title: "Integration Techniques", description: "Practice problems on integration", date: "Nov 8, 2024", status: "Available" },
        { id: "3", title: "Limits and Continuity", description: "Quiz on limits and continuity concepts", date: "Nov 5, 2024", status: "Completed" },
      ],
      summaries: [
        { id: "1", title: "Chapter 5: Advanced Derivatives", description: "Summary of key concepts and formulas", date: "Nov 11, 2024" },
        { id: "2", title: "Chapter 6: Integration Methods", description: "Overview of integration techniques", date: "Nov 9, 2024" },
      ],
      flashcards: [],
      notes: [
        { id: "1", title: "Lecture Notes: Chain Rule", description: "Detailed notes on the chain rule with examples", date: "Nov 12, 2024" },
        { id: "2", title: "Lecture Notes: Product Rule", description: "Comprehensive notes on product rule applications", date: "Nov 10, 2024" },
      ],
    },
    "2": {
      courses: [
        { id: "1", title: "Python Programming Basics", description: "Introduction to Python syntax and fundamentals", date: "Nov 1, 2024" },
        { id: "2", title: "Data Structures in Python", description: "Lists, dictionaries, sets, and tuples", date: "Oct 20, 2024" },
      ],
      studyPlans: [
        { id: "1", title: "Python Fundamentals Plan", description: "10-week Python learning journey", date: "Oct 28, 2024" },
      ],
      quizzes: [
        { id: "1", title: "Python Syntax Quiz", description: "Test your Python syntax knowledge", date: "Nov 14, 2024", status: "Available" },
        { id: "2", title: "Control Structures", description: "If statements, loops, and conditionals", date: "Nov 12, 2024", status: "Available" },
      ],
      summaries: [
        { id: "1", title: "Python Basics Summary", description: "Key concepts from Python basics course", date: "Nov 13, 2024" },
      ],
      flashcards: [],
      notes: [
        { id: "1", title: "Lecture Notes: Functions", description: "Understanding Python functions and parameters", date: "Nov 15, 2024" },
      ],
    },
  };

  return materials[instructorId] || {
    courses: [],
    studyPlans: [],
    quizzes: [],
    summaries: [],
    flashcards: [],
    notes: [],
  };
};

const InstructorHeaderAvatar = ({ instructor }: { instructor: Instructor }) => {
  const [imageError, setImageError] = useState(false);
  
  if (!instructor.avatarImage || imageError) {
    return (
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
        {instructor.avatar}
      </div>
    );
  }
  
  return (
    <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-md ring-2 ring-white">
      <Image
        src={instructor.avatarImage}
        alt={instructor.name}
        width={48}
        height={48}
        className="w-full h-full object-cover"
        onError={() => setImageError(true)}
        unoptimized
      />
    </div>
  );
};

export default function InstructorMaterialsContent({ instructorId }: { instructorId: string }) {
  const router = useRouter();
  const instructor = getInstructorData(instructorId);
  const materials = getMaterials(instructorId);

  if (!instructor) {
    return (
      <div className="p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Instructor not found</h1>
            <p className="text-gray-500 mb-4">The instructor you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push("/instructors")}
              className="px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all"
            >
              Back to Instructors
            </button>
          </div>
        </div>
      </div>
    );
  }

  const renderMaterialCard = (material: Material, icon: any, sectionType: SectionType) => {
    const Icon = icon;
    const colors = sectionColorMap[sectionType];
    
    return (
      <div
        key={material.id}
        className={`bg-white rounded-xl card-shadow p-4 flex items-center justify-between hover:card-shadow-hover hover:scale-[1.01] transition-all duration-200 cursor-pointer border-l-4 ${colors.border}`}
      >
        <div className="flex items-center gap-3 flex-1">
          <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center transition-transform hover:scale-110`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-gray-900 mb-0.5">{material.title}</h3>
            {material.description && (
              <p className="text-xs text-gray-400 mb-0.5 line-clamp-1">{material.description}</p>
            )}
            {material.date && (
              <p className="text-xs text-gray-400">{material.date}</p>
            )}
          </div>
        </div>
        {material.status && (
          <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
            material.status === "Completed" 
              ? colors.statusCompleted.bg + " " + colors.statusCompleted.text
              : colors.statusAvailable.bg + " " + colors.statusAvailable.text
          }`}>
            {material.status}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <button
              onClick={() => router.push("/instructors")}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Instructors</span>
            </button>
            <div className="flex items-center gap-3 mb-2">
              <InstructorHeaderAvatar instructor={instructor} />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{instructor.name}</h1>
                <p className="text-gray-500 text-sm">{instructor.institute}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className={`w-5 h-5 ${sectionColorMap.courses.headerIcon}`} />
            Courses
          </h2>
          <div className="space-y-3">
            {materials.courses.length > 0 ? (
              materials.courses.map((course) => renderMaterialCard(course, BookOpen, "courses"))
            ) : (
              <p className="text-sm text-gray-400 italic">No courses available</p>
            )}
          </div>
        </div>

        {/* Study Plans Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className={`w-5 h-5 ${sectionColorMap.studyPlans.headerIcon}`} />
            Study Plans
          </h2>
          <div className="space-y-3">
            {materials.studyPlans.length > 0 ? (
              materials.studyPlans.map((plan) => renderMaterialCard(plan, Calendar, "studyPlans"))
            ) : (
              <p className="text-sm text-gray-400 italic">No study plans available</p>
            )}
          </div>
        </div>

        {/* Quizzes Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileQuestion className={`w-5 h-5 ${sectionColorMap.quizzes.headerIcon}`} />
            Quizzes
          </h2>
          <div className="space-y-3">
            {materials.quizzes.length > 0 ? (
              materials.quizzes.map((quiz) => renderMaterialCard(quiz, FileQuestion, "quizzes"))
            ) : (
              <p className="text-sm text-gray-400 italic">No quizzes available</p>
            )}
          </div>
        </div>

        {/* Summaries Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className={`w-5 h-5 ${sectionColorMap.summaries.headerIcon}`} />
            Summaries
          </h2>
          <div className="space-y-3">
            {materials.summaries.length > 0 ? (
              materials.summaries.map((summary) => renderMaterialCard(summary, FileText, "summaries"))
            ) : (
              <p className="text-sm text-gray-400 italic">No summaries available</p>
            )}
          </div>
        </div>

        {/* Flashcards Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Brain className={`w-5 h-5 ${sectionColorMap.flashcards.headerIcon}`} />
            Flashcards
          </h2>
          <div className="space-y-3">
            {materials.flashcards.length > 0 ? (
              materials.flashcards.map((flashcard) => renderMaterialCard(flashcard, Brain, "flashcards"))
            ) : (
              <p className="text-sm text-gray-400 italic">No flashcards available</p>
            )}
          </div>
        </div>

        {/* Notes Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Notebook className={`w-5 h-5 ${sectionColorMap.notes.headerIcon}`} />
            Notes
          </h2>
          <div className="space-y-3">
            {materials.notes.length > 0 ? (
              materials.notes.map((note) => renderMaterialCard(note, Notebook, "notes"))
            ) : (
              <p className="text-sm text-gray-400 italic">No notes available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
