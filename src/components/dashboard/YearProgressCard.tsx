import React from 'react';
import { CalendarRange, Sparkles } from 'lucide-react';
import { getDaysInYearProgress } from '../../utils/dateUtils';
import { useApp } from '../../context/AppContext';

export const YearProgressCard: React.FC = () => {
  const { setActiveTab } = useApp();
  const { dayOfYear, totalDays, percentage, daysLeft } = getDaysInYearProgress();
  const currentYear = new Date().getFullYear();

  return (
    <div
      onClick={() => setActiveTab('goals')}
      className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <CalendarRange size={16} className="text-zinc-500 dark:text-zinc-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            {currentYear} Year Progress
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100">
          {percentage}%
        </span>
      </div>

      <div className="my-2">
        <div className="w-full h-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden p-0.5 border border-zinc-200/50 dark:border-zinc-700/50">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-mono mt-1">
        <span>Day {dayOfYear} of {totalDays}</span>
        <span className="font-semibold text-zinc-700 dark:text-zinc-300">{daysLeft} days remaining</span>
      </div>
    </div>
  );
};
