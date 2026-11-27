import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Search,
  Plus,
  Volume2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getFormattedCurrentDate } from '../../utils/dateUtils';
import { soundManager } from '../../utils/sound';

export const Header: React.FC = () => {
  const {
    activeTab,
    isDarkMode,
    toggleDarkMode,
    openQuickAddModal,
    setIsCommandPaletteOpen
  } = useApp();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setCurrentTime(
        d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const tabTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: 'Dashboard', subtitle: 'Personal cockpit & daily progress' },
    tasks: { title: 'Task Manager', subtitle: 'Organize, prioritize & execute' },
    timetable: { title: 'College Timetable', subtitle: 'Weekly schedules & lecture tracking' },
    calendar: { title: 'Calendar & Deadlines', subtitle: 'Exams, milestones & event planning' },
    notes: { title: 'Notes Workspace', subtitle: 'Distraction-free knowledge base' },
    goals: { title: 'Yearly Goals', subtitle: 'Long-term vision & milestone tracking' },
    habits: { title: 'Habit Tracker', subtitle: 'Consistency, streaks & annual heatmap' },
    focus: { title: 'Focus & Pomodoro', subtitle: 'Deep work sessions & ambient audio' },
    analytics: { title: 'Productivity Analytics', subtitle: 'Trends, completion rates & score' },
    settings: { title: 'Settings', subtitle: 'Preferences, profile & data backup' }
  };

  const currentTabInfo = tabTitles[activeTab] || { title: 'Workspace', subtitle: '' };

  const handleTestChime = () => {
    soundManager.playTaskComplete();
  };

  return (
    <header className="h-14 border-b border-[#EBEBEA] dark:border-[#2C2C2C] bg-white/80 dark:bg-[#191919]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-20 select-none">
      {/* Title & Subtitle */}
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
          {currentTabInfo.title}
        </h1>
        <span className="hidden md:inline-block text-xs text-zinc-400 dark:text-zinc-500 font-normal">
          / {currentTabInfo.subtitle}
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Live Date & Time pill */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#F7F7F5] dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 text-xs text-zinc-600 dark:text-zinc-300 font-mono">
          <CalendarIcon size={12} className="text-zinc-400" />
          <span>{getFormattedCurrentDate()}</span>
          <span className="text-zinc-300 dark:text-zinc-600">|</span>
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{currentTime}</span>
        </div>

        {/* Search / Command palette trigger */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700/80 bg-[#FBFBFA] dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 text-xs transition-colors"
          title="Search or Run Command (Cmd+K)"
        >
          <Search size={14} />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden sm:inline text-[10px] px-1 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-700 font-mono text-zinc-500 dark:text-zinc-300">
            ⌘K
          </kbd>
        </button>

        {/* Audio feedback test button */}
        <button
          onClick={handleTestChime}
          className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          title="Sound FX Ready"
        >
          <Volume2 size={16} />
        </button>

        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
        </button>

        {/* Quick Add Button */}
        <button
          onClick={() => openQuickAddModal()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-medium shadow-sm transition-all"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">New</span>
        </button>
      </div>
    </header>
  );
};
