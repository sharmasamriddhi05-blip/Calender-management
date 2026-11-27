import React, { useState } from 'react';
import { Flame, Plus, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Habit } from '../../types';
import { HabitWeeklyMatrix } from './HabitWeeklyMatrix';
import { HabitHeatmap } from './HabitHeatmap';
import { HabitModal } from './HabitModal';
import { getTodayDateString, calculateStreak } from '../../utils/dateUtils';

export const HabitsManager: React.FC = () => {
  const { habits, addHabit, updateHabit, deleteHabit, toggleHabitDate } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  const todayStr = getTodayDateString();

  // Metrics
  const habitsDoneToday = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const todayPercentage = habits.length > 0 ? Math.round((habitsDoneToday / habits.length) * 100) : 0;

  const totalCheckins = habits.reduce((acc, h) => acc + h.completedDates.length, 0);
  const highestStreak = habits.reduce((max, h) => {
    const { currentStreak } = calculateStreak(h.completedDates);
    return Math.max(max, currentStreak);
  }, 0);

  const handleOpenAdd = () => {
    setSelectedHabit(null);
    setIsModalOpen(true);
  };

  const handleEdit = (habit: Habit) => {
    setSelectedHabit(habit);
    setIsModalOpen(true);
  };

  const handleSave = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates'> | Habit) => {
    if ('id' in habitData) {
      updateHabit(habitData as Habit);
    } else {
      addHabit(habitData);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Flame size={20} className="text-amber-500" />
            <span>Habit Tracker</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Build unshakeable daily consistency, maintain streaks, and inspect your 365-day annual heatmap.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-medium shadow-sm transition-all"
        >
          <Plus size={14} />
          <span>New Habit</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <span className="text-[11px] text-zinc-400 block font-medium">Today's Progress</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{habitsDoneToday}/{habits.length}</span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">({todayPercentage}%)</span>
          </div>
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <span className="text-[11px] text-zinc-400 block font-medium">Longest Current Streak</span>
          <div className="flex items-center gap-1 mt-0.5">
            <Flame size={16} className="text-amber-500 fill-amber-500" />
            <span className="text-lg font-bold text-amber-600 dark:text-amber-400 font-mono">{highestStreak} days</span>
          </div>
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <span className="text-[11px] text-zinc-400 block font-medium">Total Check-ins Logged</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400 font-mono">{totalCheckins}</span>
            <span className="text-[11px] text-zinc-400">sessions</span>
          </div>
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <span className="text-[11px] text-zinc-400 block font-medium">Active Trackers</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{habits.length}</span>
            <span className="text-[11px] text-zinc-400">daily routines</span>
          </div>
        </div>
      </div>

      {/* Weekly Matrix */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          Weekly Habit Matrix
        </h3>
        <HabitWeeklyMatrix
          habits={habits}
          onToggleHabitDate={toggleHabitDate}
          onEditHabit={handleEdit}
        />
      </div>

      {/* Annual Heatmap */}
      <HabitHeatmap habits={habits} />

      {/* Habit Modal */}
      <HabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteHabit}
        initialData={selectedHabit}
      />
    </div>
  );
};
