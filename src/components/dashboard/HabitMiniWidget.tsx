import React from 'react';
import { Flame, Check, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTodayDateString, calculateStreak } from '../../utils/dateUtils';

export const HabitMiniWidget: React.FC = () => {
  const { habits, toggleHabitDate, setActiveTab } = useApp();
  const todayStr = getTodayDateString();

  const completedCount = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const progressPercent = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 mb-3">
        <div className="flex items-center gap-2">
          <Flame size={16} className="text-amber-500" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Daily Habits
          </h3>
        </div>
        <button
          onClick={() => setActiveTab('habits')}
          className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-0.5 transition-colors"
        >
          <span>Heatmap</span>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Mini Progress */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
          <span>Today's Consistency</span>
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">{completedCount}/{habits.length} ({progressPercent}%)</span>
        </div>
        <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Habits List */}
      <div className="flex-1 overflow-y-auto space-y-2 max-h-56 pr-1">
        {habits.map(habit => {
          const isDone = habit.completedDates.includes(todayStr);
          const { currentStreak } = calculateStreak(habit.completedDates);

          return (
            <div
              key={habit.id}
              onClick={() => toggleHabitDate(habit.id, todayStr)}
              className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer select-none transition-all ${
                isDone
                  ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-800/40'
                  : 'bg-zinc-50/40 dark:bg-zinc-800/30 border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <span className="text-base shrink-0">{habit.icon}</span>
                <span className={`text-xs font-medium truncate ${isDone ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-400'}`}>
                  {habit.name}
                </span>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {currentStreak > 0 && (
                  <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400 font-mono">
                    <Flame size={11} className="fill-amber-500 text-amber-500" />
                    {currentStreak}
                  </span>
                )}

                <div
                  className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                    isDone
                      ? 'bg-amber-500 text-white'
                      : 'border border-zinc-300 dark:border-zinc-600'
                  }`}
                >
                  {isDone ? <Check size={12} strokeWidth={3} /> : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
