import React from 'react';
import { Sparkles, Plus, CheckSquare, FileText, Calendar, Target } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getGreeting } from '../../utils/dateUtils';

export const GreetingHeader: React.FC = () => {
  const { userProfile, openQuickAddModal } = useApp();
  const { greeting } = getGreeting();

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">{userProfile.avatar || '👨‍💻'}</span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {greeting}, {userProfile.name}
          </h2>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xl italic flex items-center gap-1.5">
          <Sparkles size={13} className="text-amber-500 shrink-0 not-italic" />
          "{userProfile.quote}"
        </p>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => openQuickAddModal('task')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium shadow-xs transition-colors"
        >
          <CheckSquare size={13} className="text-blue-500" />
          <span>+ Task</span>
        </button>

        <button
          onClick={() => openQuickAddModal('note')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium shadow-xs transition-colors"
        >
          <FileText size={13} className="text-emerald-500" />
          <span>+ Note</span>
        </button>

        <button
          onClick={() => openQuickAddModal('event')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium shadow-xs transition-colors"
        >
          <Calendar size={13} className="text-violet-500" />
          <span>+ Event</span>
        </button>

        <button
          onClick={() => openQuickAddModal('goal')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium shadow-xs transition-colors"
        >
          <Target size={13} className="text-rose-500" />
          <span>+ Goal</span>
        </button>
      </div>
    </div>
  );
};
