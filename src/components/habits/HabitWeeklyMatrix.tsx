import React from 'react';
import { Check, Flame, MoreHorizontal } from 'lucide-react';
import { Habit } from '../../types';
import { getWeekDates, calculateStreak } from '../../utils/dateUtils';

interface HabitWeeklyMatrixProps {
  habits: Habit[];
  onToggleHabitDate: (habitId: string, dateStr: string) => void;
  onEditHabit: (habit: Habit) => void;
}

export const HabitWeeklyMatrix: React.FC<HabitWeeklyMatrixProps> = ({
  habits,
  onToggleHabitDate,
  onEditHabit
}) => {
  const weekDays = getWeekDates();

  return (
    <div className="bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs overflow-x-auto select-none">
      <table className="w-full text-left text-xs border-collapse min-w-[650px]">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
            <th className="py-3 px-4 font-semibold text-zinc-700 dark:text-zinc-300 w-1/3">
              Habit Name
            </th>
            <th className="py-3 px-2 font-semibold text-zinc-500 text-center w-24">
              Streaks
            </th>
            {weekDays.map(day => (
              <th
                key={day.date}
                className={`py-3 px-2 text-center ${
                  day.isToday ? 'bg-amber-50/40 dark:bg-amber-950/20 font-bold text-amber-600 dark:text-amber-400' : 'text-zinc-500'
                }`}
              >
                <div className="text-[10px] uppercase font-mono">{day.dayName}</div>
                <div className="text-xs">{day.dayNumber}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {habits.map(habit => {
            const { currentStreak, bestStreak } = calculateStreak(habit.completedDates);

            return (
              <tr
                key={habit.id}
                className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors"
              >
                {/* Name & Category */}
                <td className="py-3 px-4">
                  <div
                    onClick={() => onEditHabit(habit)}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-base shrink-0">{habit.icon}</span>
                      <div className="truncate">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100 block truncate group-hover:text-blue-500 transition-colors">
                          {habit.name}
                        </span>
                        <span className="text-[10px] text-zinc-400 capitalize">
                          {habit.category} • {habit.targetDaysPerWeek}d/wk
                        </span>
                      </div>
                    </div>
                  </div>
                </td>

                {/* Streak Badge */}
                <td className="py-3 px-2 text-center">
                  <div className="inline-flex items-center gap-1 font-mono font-bold text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full">
                    <Flame size={12} className="fill-amber-500 text-amber-500" />
                    <span>{currentStreak}d</span>
                  </div>
                </td>

                {/* Days Checkboxes */}
                {weekDays.map(day => {
                  const isChecked = habit.completedDates.includes(day.date);

                  return (
                    <td
                      key={day.date}
                      className={`py-3 px-2 text-center ${
                        day.isToday ? 'bg-amber-50/20 dark:bg-amber-950/10' : ''
                      }`}
                    >
                      <button
                        onClick={() => onToggleHabitDate(habit.id, day.date)}
                        className={`w-6 h-6 mx-auto rounded-md flex items-center justify-center transition-all ${
                          isChecked
                            ? 'bg-amber-500 text-white shadow-xs scale-105'
                            : 'border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        {isChecked && <Check size={14} strokeWidth={3} />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
