import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  CheckSquare,
  Clock,
  Calendar,
  FileText,
  Target,
  Flame,
  Timer,
  BarChart3,
  Settings,
  Plus,
  Moon,
  Sun,
  RotateCcw,
  LayoutDashboard
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActiveTab } from '../../types';

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setActiveTab,
    tasks,
    notes,
    openQuickAddModal,
    toggleDarkMode,
    isDarkMode,
    handleResetDemoData
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  interface CommandItem {
    id: string;
    title: string;
    category: 'Navigation' | 'Actions' | 'Tasks' | 'Notes';
    icon: React.ReactNode;
    action: () => void;
  }

  const allItems: CommandItem[] = [
    // Navigation
    { id: 'nav-dash', title: 'Go to Dashboard', category: 'Navigation', icon: <LayoutDashboard size={14} />, action: () => { setActiveTab('dashboard'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-tasks', title: 'Go to My Tasks', category: 'Navigation', icon: <CheckSquare size={14} />, action: () => { setActiveTab('tasks'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-tt', title: 'Go to Timetable', category: 'Navigation', icon: <Clock size={14} />, action: () => { setActiveTab('timetable'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-cal', title: 'Go to Calendar', category: 'Navigation', icon: <Calendar size={14} />, action: () => { setActiveTab('calendar'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-notes', title: 'Go to Notes Workspace', category: 'Navigation', icon: <FileText size={14} />, action: () => { setActiveTab('notes'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-goals', title: 'Go to Yearly Goals', category: 'Navigation', icon: <Target size={14} />, action: () => { setActiveTab('goals'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-habits', title: 'Go to Habit Tracker', category: 'Navigation', icon: <Flame size={14} />, action: () => { setActiveTab('habits'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-focus', title: 'Go to Focus & Pomodoro', category: 'Navigation', icon: <Timer size={14} />, action: () => { setActiveTab('focus'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-analytics', title: 'Go to Analytics', category: 'Navigation', icon: <BarChart3 size={14} />, action: () => { setActiveTab('analytics'); setIsCommandPaletteOpen(false); } },
    { id: 'nav-settings', title: 'Go to Settings', category: 'Navigation', icon: <Settings size={14} />, action: () => { setActiveTab('settings'); setIsCommandPaletteOpen(false); } },

    // Actions
    { id: 'act-task', title: 'Create New Task', category: 'Actions', icon: <Plus size={14} />, action: () => { setIsCommandPaletteOpen(false); openQuickAddModal('task'); } },
    { id: 'act-note', title: 'Create New Note', category: 'Actions', icon: <Plus size={14} />, action: () => { setIsCommandPaletteOpen(false); openQuickAddModal('note'); } },
    { id: 'act-event', title: 'Add Calendar Event', category: 'Actions', icon: <Plus size={14} />, action: () => { setIsCommandPaletteOpen(false); openQuickAddModal('event'); } },
    { id: 'act-theme', title: `Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`, category: 'Actions', icon: isDarkMode ? <Sun size={14} /> : <Moon size={14} />, action: () => { toggleDarkMode(); setIsCommandPaletteOpen(false); } },
    { id: 'act-reset', title: 'Reset to Demo Data', category: 'Actions', icon: <RotateCcw size={14} />, action: () => { handleResetDemoData(); setIsCommandPaletteOpen(false); } },

    // Tasks search matches
    ...tasks.slice(0, 8).map(task => ({
      id: `task-${task.id}`,
      title: task.title,
      category: 'Tasks' as const,
      icon: <CheckSquare size={14} className={task.status === 'completed' ? 'text-emerald-500' : 'text-zinc-400'} />,
      action: () => { setActiveTab('tasks'); setIsCommandPaletteOpen(false); }
    })),

    // Notes search matches
    ...notes.slice(0, 8).map(note => ({
      id: `note-${note.id}`,
      title: note.title,
      category: 'Notes' as const,
      icon: <FileText size={14} className="text-zinc-400" />,
      action: () => { setActiveTab('notes'); setIsCommandPaletteOpen(false); }
    }))
  ];

  const filteredItems = query.trim() === ''
    ? allItems.slice(0, 12)
    : allItems.filter(item => item.title.toLowerCase().includes(query.toLowerCase()));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredItems.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      setIsCommandPaletteOpen(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-xs animate-fade-in"
      onClick={() => setIsCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-white dark:bg-[#202022] rounded-xl shadow-modal border border-zinc-200 dark:border-zinc-700/80 overflow-hidden"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Box */}
        <div className="flex items-center px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
          <Search size={18} className="text-zinc-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command, search tasks, notes or pages..."
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-none"
          />
          <kbd className="text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-400 font-mono">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-400">
              No matching commands or items found
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-zinc-100 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-zinc-500 dark:text-zinc-400 shrink-0">
                      {item.icon}
                    </span>
                    <span className="font-medium truncate">{item.title}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 uppercase tracking-wider shrink-0 font-mono">
                    {item.category}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div className="px-4 py-2 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
          <span>Navigate with ↑ ↓</span>
          <span>Select with ↵ Enter</span>
        </div>
      </div>
    </div>
  );
};
