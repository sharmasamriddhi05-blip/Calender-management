import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NotesSidebar } from './NotesSidebar';
import { NoteEditor } from './NoteEditor';
import { Note } from '../../types';
import { FileText, Plus } from 'lucide-react';

export const NotesManager: React.FC = () => {
  const { notes, addNote, updateNote, deleteNote, togglePinNote } = useApp();

  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  const handleCreateNote = () => {
    const newId = addNote({
      title: 'Untitled Note',
      content: '# Untitled Note\n\nWrite your thoughts, lecture notes, or ideas here...',
      category: selectedCategory === 'all' ? 'Academics' : selectedCategory,
      tags: [],
      isPinned: false
    });
    setSelectedNoteId(newId);
  };

  const handleDeleteNote = (id: string) => {
    deleteNote(id);
    const remaining = notes.filter(n => n.id !== id);
    setSelectedNoteId(remaining[0]?.id || null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 h-[calc(100vh-5rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80 dark:border-zinc-800 shrink-0 mb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <FileText size={20} />
            <span>Notes Workspace</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Notion-style distraction-free document editor with markdown formatting, autosave, and folders.
          </p>
        </div>
      </div>

      {/* Main Split Layout */}
      {notes.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-[#1E1E20] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <FileText size={36} className="text-zinc-300 dark:text-zinc-600 mb-2" />
          <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">No notes yet</h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-sm">
            Create your first lecture note, study cheat sheet, or project brainstorm.
          </p>
          <button
            onClick={handleCreateNote}
            className="mt-4 px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-xs font-medium"
          >
            + Create First Note
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-0 overflow-hidden">
          {/* Notes Sidebar */}
          <NotesSidebar
            notes={notes}
            selectedNoteId={activeNote?.id || null}
            onSelectNote={setSelectedNoteId}
            onAddNote={handleCreateNote}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Active Note Editor */}
          {activeNote && (
            <NoteEditor
              key={activeNote.id}
              note={activeNote}
              onUpdate={updateNote}
              onDelete={handleDeleteNote}
              onTogglePin={togglePinNote}
            />
          )}
        </div>
      )}
    </div>
  );
};
