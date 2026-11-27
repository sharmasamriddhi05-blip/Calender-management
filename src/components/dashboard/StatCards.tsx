import React from 'react';
import {
  TrendingUp,
  CheckCircle2,
  Flame,
  Timer
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTodayDateString } from '../../utils/dateUtils';

export const StatCards: React.FC = () => {
  const { tasks, habits, focusSessions, setActiveTab } = useApp();
  const todayStr = getTodayDateString();

  // Tasks today
  const todayTasks = tasks.filter(t => t.dueDate === todayStr || t.status === 'completed');
  const completedTodayTasks = todayTasks.filter(t => t.status === 'completed').length;
  const taskProgress = todayTasks.length > 0 ? Math.round((completedTodayTasks / todayTasks.length) * 100) : 0;

  // Habits today
  const habitsDoneToday = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const habitPercentage = habits.length > 0 ? Math.round((habitsDoneToday / habits.length) * 100) : 0;

  // Focus today
  const todayFocusSessions = focusSessions.filter(f => f.completedAt.startsWith(todayStr));
  const totalFocusMinutes = todayFocusSessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
  const focusHoursFormatted = (totalFocusMinutes / 60).toFixed(1);

  // Overall Daily Productivity Score (weighted: 50% tasks, 30% habits, 20% focus if >= 25m)
  const focusFactor = Math.min(100, (totalFocusMinutes / 50) * 100);
  const productivityScore = Math.round((taskProgress * 0.5) + (habitPercentage * 0.3) + (focusFactor * 0.2));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
      {/* Productivity Score */}
      <div
        onClick={() => setActiveTab('analytics')}
        className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
          <span className="text-xs font-medium">Daily Productivity</span>
          <div className="p-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
            <TrendingUp size={14} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{productivityScore}%</span>
          <span className="text-[11px] text-zinc-400">score</span>
        </div>
        {/* Progress bar */}
        <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${productivityScore}%` }}
          />
        </div>
      </div>

      {/* Today Tasks */}
      <div
        onClick={() => setActiveTab('tasks')}
        className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
          <span className="text-xs font-medium">Tasks Completed</span>
          <div className="p-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
            <CheckCircle2 size={14} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {completedTodayTasks}
            <span className="text-base font-normal text-zinc-400">/{todayTasks.length}</span>
          </span>
          <span className="text-[11px] text-zinc-400">done</span>
        </div>
        <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${taskProgress}%` }}
          />
        </div>
      </div>

      {/* Daily Habits */}
      <div
        onClick={() => setActiveTab('habits')}
        className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
          <span className="text-xs font-medium">Habits Checked</span>
          <div className="p-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
            <Flame size={14} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {habitsDoneToday}
            <span className="text-base font-normal text-zinc-400">/{habits.length}</span>
          </span>
          <span className="text-[11px] text-zinc-400">habits</span>
        </div>
        <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${habitPercentage}%` }}
          />
        </div>
      </div>

      {/* Focus Time */}
      <div
        onClick={() => setActiveTab('focus')}
        className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
          <span className="text-xs font-medium">Deep Focus</span>
          <div className="p-1 rounded-md bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400">
            <Timer size={14} />
          </div>
        </div>
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{focusHoursFormatted}h</span>
          <span className="text-[11px] text-zinc-400">logged today</span>
        </div>
        <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (totalFocusMinutes / 120) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
