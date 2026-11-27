import React from 'react';
import { Habit } from '../../types';

interface HabitHeatmapProps {
  habits: Habit[];
}

export const HabitHeatmap: React.FC<HabitHeatmapProps> = ({ habits }) => {
  const currentYear = new Date().getFullYear();
  const startDate = new Date(currentYear, 0, 1);
  const endDate = new Date(currentYear, 11, 31);

  // Map each date string to count of completed habits
  const completionMap = new Map<string, number>();
  habits.forEach(habit => {
    habit.completedDates.forEach(dateStr => {
      completionMap.set(dateStr, (completionMap.get(dateStr) || 0) + 1);
    });
  });

  // Build weeks array
  const weeks: { dateStr: string; count: number; level: number }[][] = [];
  let currentWeek: { dateStr: string; count: number; level: number }[] = [];

  // Pad the first week to align with Sunday/Monday
  const startDay = startDate.getDay();
  for (let i = 0; i < startDay; i++) {
    currentWeek.push({ dateStr: '', count: -1, level: 0 });
  }

  const cur = new Date(startDate);
  while (cur <= endDate) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const d = String(cur.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;

    const count = completionMap.get(dateStr) || 0;
    let level = 0;
    if (count >= 4) level = 4;
    else if (count === 3) level = 3;
    else if (count === 2) level = 2;
    else if (count === 1) level = 1;

    currentWeek.push({ dateStr, count, level });

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }

    cur.setDate(cur.getDate() + 1);
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({ dateStr: '', count: -1, level: 0 });
    }
    weeks.push(currentWeek);
  }

  const getColorClass = (level: number, count: number) => {
    if (count === -1) return 'bg-transparent';
    switch (level) {
      case 0: return 'bg-zinc-100 dark:bg-zinc-800/80';
      case 1: return 'bg-emerald-200 dark:bg-emerald-950/80';
      case 2: return 'bg-emerald-400 dark:bg-emerald-800';
      case 3: return 'bg-emerald-500 dark:bg-emerald-600';
      case 4: return 'bg-emerald-600 dark:bg-emerald-400';
      default: return 'bg-zinc-100 dark:bg-zinc-800';
    }
  };

  return (
    <div className="p-5 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs select-none">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          Annual Activity Heatmap ({currentYear})
        </h3>

        {/* Legend */}
        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded-xs bg-zinc-100 dark:bg-zinc-800/80" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-200 dark:bg-emerald-950/80" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-400 dark:bg-emerald-800" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-500 dark:bg-emerald-600" />
          <div className="w-2.5 h-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-400" />
          <span>More</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="flex gap-1 min-w-[700px]">
          {weeks.map((week, wIdx) => (
            <div key={`w-${wIdx}`} className="flex flex-col gap-1">
              {week.map((day, dIdx) => {
                if (day.count === -1) {
                  return <div key={`d-${dIdx}`} className="w-2.5 h-2.5 bg-transparent" />;
                }

                return (
                  <div
                    key={day.dateStr}
                    title={`${day.dateStr}: ${day.count} habits completed`}
                    className={`w-2.5 h-2.5 rounded-xs transition-transform hover:scale-125 cursor-pointer ${getColorClass(
                      day.level,
                      day.count
                    )}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 text-[11px] text-zinc-400 font-mono">
        Showing daily habit completion intensity across 365 days of {currentYear}.
      </div>
    </div>
  );
};
