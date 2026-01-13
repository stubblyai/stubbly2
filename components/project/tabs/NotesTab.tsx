"use client";

import { useState } from "react";
import { Plus, X, BookOpen } from "lucide-react";

interface Note {
  id: number;
  text: string;
}

// Dummy notes data
const initialNotes: Note[] = [];

export default function NotesTab() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [newNoteText, setNewNoteText] = useState("");

  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    
    const newNote: Note = {
      id: Date.now(),
      text: newNoteText.trim(),
    };
    
    setNotes([...notes, newNote]);
    setNewNoteText("");
  };

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleExplainMore = (noteText: string) => {
    // This would send to AI chat - placeholder for now
    console.log("Explain more for note:", noteText);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {notes.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-2">No bullet points yet</p>
          <p className="text-sm text-gray-400">Add your first bullet point below</p>
        </div>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="bg-white rounded-xl card-shadow p-6 animate-slide-up">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 mb-3">{note.text}</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleExplainMore(note.text)}
                    className="flex items-center gap-2 px-3 py-1.5 text-primary-500 text-sm font-medium hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Explain more
                  </button>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}

      {/* Add New Note */}
      <div className="bg-white rounded-xl card-shadow p-6">
        <div className="flex items-start gap-4">
          <div className="w-2 h-2 rounded-full bg-primary-300 mt-2 flex-shrink-0" />
          <div className="flex-1">
            <textarea
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a bulletpoint +"
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 resize-none text-sm"
              rows={3}
            />
            <div className="flex items-center justify-end mt-3">
              <button
                onClick={handleAddNote}
                disabled={!newNoteText.trim()}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-b from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-md hover:scale-105 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Plus className="w-4 h-4" />
                Add Bullet Point
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

