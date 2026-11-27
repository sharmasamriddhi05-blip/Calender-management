import React from 'react';
import { Plus, Search, Pin, FileText } from 'lucide-react';
import { Note } from '../../types';

interface NotesSidebarProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onAddNote: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

export const NotesSidebar: React.FC<NotesSidebarProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onAddNote,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange
}) => {
  // Extract all categories
  const categories = ['all', ...Array.from(new Set(notes.map(n => n.category || 'General')))];

  const filteredNotes = notes.filter(n => {
    if (selectedCategory !== 'all' && (n.category || 'General') !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const matchTitle = n.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchContent = n.content.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchTitle && !matchContent) return false;
    }
    return true;
  });

  const pinnedNotes = filteredNotes.filter(n => n.isPinned);
  const otherNotes = filteredNotes.filter(n => !n.isPinned);

  return (
    <div className="w-full md:w-80 flex flex-col h-full bg-white dark:bg-[#1E1E20] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs overflow-hidden select-none">
      {/* Header & Add Button */}
      <div className="p-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          Notes ({notes.length})
        </h3>
        <button
          onClick={onAddNote}
          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium hover:bg-zinc-800 dark:hover:bg-white transition-all shadow-xs"
        >
          <Plus size={13} />
          <span>New Note</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="p-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-zinc-400" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg text-xs outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-1 text-[11px]">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-2 py-0.5 rounded-full capitalize whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Note List */}
      <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/80">
        {filteredNotes.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-400">
            No notes found
          </div>
        ) : (
          <>
            {/* Pinned Section */}
            {pinnedNotes.length > 0 && (
              <div className="p-2 bg-amber-50/20 dark:bg-amber-950/10">
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider px-2 mb-1 flex items-center gap-1">
                  <Pin size={10} className="fill-amber-500" /> Pinned
                </span>
                <div className="space-y-1">
                  {pinnedNotes.map(n => renderNoteCard(n, selectedNoteId, onSelectNote))}
                </div>
              </div>
            )}

            {/* Other Notes */}
            <div className="p-2 space-y-1">
              {otherNotes.map(n => renderNoteCard(n, selectedNoteId, onSelectNote))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const renderNoteCard = (
  n: Note,
  selectedNoteId: string | null,
  onSelectNote: (id: string) => void
) => {
  const isSelected = selectedNoteId === n.id;
  const snippet = n.content.replace(/[#*`>-]/g, '').trim().slice(0, 60);

  return (
    <div
      key={n.id}
      onClick={() => onSelectNote(n.id)}
      className={`p-2.5 rounded-lg text-left cursor-pointer transition-all ${
        isSelected
          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
          : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40 text-zinc-600 dark:text-zinc-400'
      }`}
    >
      <div className="flex items-center justify-between gap-1 mb-1">
        <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
          {n.icon || '📄'} {n.title || 'Untitled Note'}
        </h4>
        {n.isPinned && <Pin size={11} className="text-amber-500 fill-amber-500 shrink-0" />}
      </div>

      <p className="text-[11px] text-zinc-400 line-clamp-1 mb-1.5 font-sans">
        {snippet || 'Empty note...'}
      </p>

      <div className="flex items-center justify-between text-[10px] text-zinc-400">
        <span className="px-1.5 py-0.2 rounded bg-zinc-200/50 dark:bg-zinc-700/60 font-medium">
          {n.category || 'General'}
        </span>
        <span className="font-mono">{new Date(n.updatedAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};
