import React, { useState } from 'react';
import { Target, Plus, CalendarRange, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Goal, GoalCategory } from '../../types';
import { GoalCard } from './GoalCard';
import { GoalModal } from './GoalModal';
import { getDaysInYearProgress } from '../../utils/dateUtils';

const CATEGORIES: { id: string; label: string }[] = [
  { id: 'all', label: 'All Goals' },
  { id: 'career', label: 'Career' },
  { id: 'academics', label: 'Academics' },
  { id: 'health', label: 'Health' },
  { id: 'finance', label: 'Finance' },
  { id: 'personal', label: 'Personal' },
  { id: 'travel', label: 'Travel' },
];

export const GoalsManager: React.FC = () => {
  const { goals, addGoal, updateGoal, deleteGoal, toggleMilestone } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);

  const { dayOfYear, totalDays, percentage, daysLeft } = getDaysInYearProgress();
  const currentYear = new Date().getFullYear();

  const filteredGoals = selectedCategory === 'all'
    ? goals
    : goals.filter(g => g.category === selectedCategory);

  const handleOpenAdd = () => {
    setSelectedGoal(null);
    setIsModalOpen(true);
  };

  const handleEdit = (goal: Goal) => {
    setSelectedGoal(goal);
    setIsModalOpen(true);
  };

  const handleSaveGoal = (goalData: Omit<Goal, 'id'> | Goal) => {
    if ('id' in goalData) {
      updateGoal(goalData as Goal);
    } else {
      addGoal(goalData);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Target size={20} />
            <span>Yearly Goals & Vision Board</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Turn ambitious long-term aspirations into measurable milestones and track annual progress.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-medium shadow-sm transition-all"
        >
          <Plus size={14} />
          <span>New Goal</span>
        </button>
      </div>

      {/* Year Progress Banner */}
      <div className="p-5 rounded-xl bg-gradient-to-r from-blue-50/50 via-indigo-50/50 to-purple-50/50 dark:from-blue-950/20 dark:via-indigo-950/20 dark:to-purple-950/20 border border-blue-100 dark:border-blue-900/40 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <CalendarRange size={18} className="text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {currentYear} Year Progress ({percentage}% Completed)
            </h3>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
            Day {dayOfYear} of {totalDays} • {daysLeft} days remaining in {currentYear}
          </span>
        </div>

        <div className="w-full h-3 bg-white/80 dark:bg-zinc-800/80 rounded-full overflow-hidden p-0.5 border border-zinc-200/60 dark:border-zinc-700/60">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xs'
                : 'bg-white dark:bg-[#202022] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Goals Vision Grid */}
      {filteredGoals.length === 0 ? (
        <div className="py-16 text-center text-zinc-400 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          <Target size={32} className="mx-auto mb-2 text-zinc-300 dark:text-zinc-600" />
          <p className="text-xs font-medium">No goals found in this category</p>
          <button
            onClick={handleOpenAdd}
            className="mt-3 px-3 py-1.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-xs font-medium"
          >
            + Create Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGoals.map(goal => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onToggleMilestone={toggleMilestone}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      {/* Goal Modal */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveGoal}
        onDelete={deleteGoal}
        initialData={selectedGoal}
      />
    </div>
  );
};
