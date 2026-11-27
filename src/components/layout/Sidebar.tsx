import React, { useState } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Clock,
  Calendar as CalendarIcon,
  FileText,
  Target,
  Flame,
  Timer,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  Compass,
  Command
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActiveTab } from '../../types';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    tasks,
    userProfile,
    openQuickAddModal,
    setIsCommandPaletteOpen
  } = useApp();

  const [isCollapsed, setIsCollapsed] = useState(false);

  const pendingTasksCount = tasks.filter(t => t.status !== 'completed').length;

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'tasks', label: 'My Tasks', icon: <CheckSquare size={18} />, badge: pendingTasksCount },
    { id: 'timetable', label: 'Timetable', icon: <Clock size={18} /> },
    { id: 'calendar', label: 'Calendar', icon: <CalendarIcon size={18} /> },
    { id: 'notes', label: 'Notes Workspace', icon: <FileText size={18} /> },
    { id: 'goals', label: 'Yearly Goals', icon: <Target size={18} /> },
    { id: 'habits', label: 'Habit Tracker', icon: <Flame size={18} /> },
    { id: 'focus', label: 'Focus & Pomodoro', icon: <Timer size={18} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> }
  ];

  return (
    <aside
      className={`relative flex flex-col border-r border-[#EBEBEA] dark:border-[#2C2C2C] bg-[#F7F7F5] dark:bg-[#1E1E20] transition-all duration-300 select-none z-30 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-[#EBEBEA] dark:border-[#2C2C2C]">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center text-white dark:text-zinc-900 font-semibold shadow-sm">
              <Compass size={16} />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-zinc-100 leading-tight">
                LifeOS
              </span>
              <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 tracking-wider uppercase">
                Personal Workspace
              </span>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-1.5 rounded-md hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors ${
            isCollapsed ? 'mx-auto' : ''
          }`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Quick Add and Search Bar Button */}
      <div className="p-3 space-y-2 border-b border-[#EBEBEA] dark:border-[#2C2C2C]">
        <button
          onClick={() => openQuickAddModal()}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 text-xs font-medium rounded-lg shadow-sm transition-all"
          title="Quick Add (Task, Note, Event, Goal)"
        >
          <Plus size={15} />
          {!isCollapsed && <span>Quick Add</span>}
        </button>

        {!isCollapsed && (
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="w-full flex items-center justify-between px-2.5 py-1.5 bg-white/70 dark:bg-zinc-800/60 hover:bg-white dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700/60 rounded-md text-xs transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <Command size={12} /> Search...
            </span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-700 font-mono text-zinc-400">
              ⌘K
            </kbd>
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {navItems.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/40 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200'
              } ${isCollapsed ? 'justify-center px-0' : ''}`}
              title={isCollapsed ? item.label : undefined}
            >
              <span className={isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-500 dark:text-zinc-400'}>
                {item.icon}
              </span>
              {!isCollapsed && (
                <div className="flex-1 flex items-center justify-between text-left">
                  <span>{item.label}</span>
                  {item.badge !== undefined && (typeof item.badge === 'number' ? item.badge > 0 : Boolean(item.badge)) && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                        isActive
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile Mini Footer */}
      <div className="p-3 border-t border-[#EBEBEA] dark:border-[#2C2C2C] bg-white/40 dark:bg-zinc-900/40">
        <div
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-zinc-200/50 dark:hover:bg-zinc-800 cursor-pointer transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title="Open Profile Settings"
        >
          <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm shadow-inner shrink-0">
            {userProfile.avatar || '👨‍💻'}
          </div>
          {!isCollapsed && (
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {userProfile.name}
              </span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
                {userProfile.major}
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
