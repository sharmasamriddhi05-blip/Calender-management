import React from 'react';
import { Calendar, Check, MoreVertical } from 'lucide-react';
import { Goal } from '../../types';
import { getCountdownDays } from '../../utils/dateUtils';

interface GoalCardProps {
  goal: Goal;
  onToggleMilestone: (goalId: string, milestoneId: string) => void;
  onEdit: (goal: Goal) => void;
}

const getCategoryColor = (cat: Goal['category']) => {
  switch (cat) {
    case 'academics': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';
    case 'career': return 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300';
    case 'health': return 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300';
    case 'finance': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300';
    case 'personal': return 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300';
    case 'travel': return 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300';
  }
};

export const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  onToggleMilestone,
  onEdit
}) => {
  const { text: countdownText } = getCountdownDays(goal.targetDate);
  const completedMilestones = goal.milestones.filter(m => m.completed).length;

  return (
    <div
      onClick={() => onEdit(goal)}
      className="p-5 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 cursor-pointer transition-all flex flex-col justify-between group"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{goal.icon || '🎯'}</span>
            <div>
              <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${getCategoryColor(goal.category)}`}>
                {goal.category}
              </span>
            </div>
          </div>

          <span className="text-[10px] font-mono text-zinc-400">
            Target: {countdownText}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {goal.title}
        </h3>

        {goal.description && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
            {goal.description}
          </p>
        )}

        {/* Progress Bar */}
        <div className="mt-4 mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-zinc-400">Progress</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100 font-mono">
              {goal.progress}%
            </span>
          </div>
          <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                goal.progress >= 100 ? 'bg-emerald-500' : 'bg-blue-500'
              }`}
              style={{ width: `${goal.progress}%` }}
            />
          </div>
        </div>

        {/* Milestones list */}
        {goal.milestones.length > 0 && (
          <div className="space-y-1.5 mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
              Milestones ({completedMilestones}/{goal.milestones.length})
            </div>
            {goal.milestones.slice(0, 3).map(m => (
              <div
                key={m.id}
                onClick={e => {
                  e.stopPropagation();
                  onToggleMilestone(goal.id, m.id);
                }}
                className="flex items-center gap-2 text-xs cursor-pointer select-none py-0.5"
              >
                <div
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 transition-colors ${
                    m.completed ? 'bg-emerald-500 text-white' : 'border border-zinc-300 dark:border-zinc-600'
                  }`}
                >
                  {m.completed && <Check size={10} strokeWidth={3} />}
                </div>
                <span className={`truncate text-[11px] ${m.completed ? 'line-through text-zinc-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
                  {m.title}
                </span>
              </div>
            ))}

            {goal.milestones.length > 3 && (
              <span className="text-[10px] text-zinc-400 font-mono block pt-1">
                +{goal.milestones.length - 3} more milestones...
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 font-mono">
        <span className="flex items-center gap-1">
          <Calendar size={11} /> {goal.targetDate}
        </span>
        <span className="text-[10px] text-zinc-400 group-hover:underline">
          Edit details →
        </span>
      </div>
    </div>
  );
};
