import React from 'react';
import { Plus, MapPin, User, Clock } from 'lucide-react';
import { TimetableClass, DayOfWeek } from '../../types';
import { getCurrentDayOfWeek, getCurrentTimeHHMM, isTimeInRange } from '../../utils/dateUtils';

interface TimetableWeeklyGridProps {
  classes: TimetableClass[];
  onSelectClass: (c: TimetableClass) => void;
  onAddClassOnDay: (day: DayOfWeek) => void;
}

const DAYS: { id: DayOfWeek; label: string }[] = [
  { id: 'mon', label: 'Monday' },
  { id: 'tue', label: 'Tuesday' },
  { id: 'wed', label: 'Wednesday' },
  { id: 'thu', label: 'Thursday' },
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
];

export const TimetableWeeklyGrid: React.FC<TimetableWeeklyGridProps> = ({
  classes,
  onSelectClass,
  onAddClassOnDay
}) => {
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTimeHHMM();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 select-none">
      {DAYS.map(day => {
        const isToday = currentDay === day.id;
        const dayClasses = classes
          .filter(c => c.day === day.id)
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        return (
          <div
            key={day.id}
            className={`flex flex-col rounded-xl border transition-all ${
              isToday
                ? 'bg-white dark:bg-[#202022] border-emerald-500/60 dark:border-emerald-500/50 shadow-sm ring-1 ring-emerald-500/20'
                : 'bg-white/60 dark:bg-[#1e1e20]/60 border-zinc-200/80 dark:border-zinc-800'
            }`}
          >
            {/* Column Header */}
            <div
              className={`p-3 border-b flex items-center justify-between ${
                isToday
                  ? 'border-emerald-100 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/20 rounded-t-xl'
                  : 'border-zinc-100 dark:border-zinc-800'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {day.label}
                </span>
                {isToday && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-500 text-white font-bold uppercase tracking-wider">
                    Today
                  </span>
                )}
              </div>
              <button
                onClick={() => onAddClassOnDay(day.id)}
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title={`Add class to ${day.label}`}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Classes inside Day column */}
            <div className="p-2 flex-1 space-y-2 min-h-60 overflow-y-auto">
              {dayClasses.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-xs text-zinc-400">No classes</span>
                  <button
                    onClick={() => onAddClassOnDay(day.id)}
                    className="mt-2 text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 underline"
                  >
                    + Add Slot
                  </button>
                </div>
              ) : (
                dayClasses.map((item, idx) => {
                  const isNow = isToday && isTimeInRange(currentTime, item.startTime, item.endTime);
                  const prevItem = idx > 0 ? dayClasses[idx - 1] : null;
                  const hasGap = prevItem && prevItem.endTime < item.startTime;

                  return (
                    <React.Fragment key={item.id}>
                      {/* Free Period Detection */}
                      {hasGap && (
                        <div className="px-2 py-1 rounded-md bg-zinc-100/70 dark:bg-zinc-800/50 border border-dashed border-zinc-300 dark:border-zinc-700 text-[10px] text-zinc-500 dark:text-zinc-400 text-center font-mono">
                          ☕ Free: {prevItem.endTime} - {item.startTime}
                        </div>
                      )}

                      <div
                        onClick={() => onSelectClass(item)}
                        className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all hover:scale-[1.01] ${
                          isNow
                            ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 shadow-xs'
                            : 'border-zinc-200/70 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-800/40 hover:border-zinc-300 dark:hover:border-zinc-700'
                        }`}
                        style={{ borderLeftWidth: 4, borderLeftColor: item.color }}
                      >
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight">
                            {item.subject}
                          </h4>
                          {isNow && (
                            <span className="px-1 py-0.2 rounded bg-emerald-500 text-white text-[8px] font-bold uppercase tracking-wider shrink-0 animate-pulse">
                              NOW
                            </span>
                          )}
                        </div>

                        <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mb-1.5">
                          <Clock size={10} />
                          <span>{item.startTime} - {item.endTime}</span>
                        </div>

                        <div className="space-y-0.5 text-[10px] text-zinc-500 dark:text-zinc-400">
                          <div className="flex items-center gap-1 truncate">
                            <MapPin size={10} className="shrink-0 text-zinc-400" />
                            <span className="truncate">{item.room}</span>
                          </div>
                          <div className="flex items-center gap-1 truncate">
                            <User size={10} className="shrink-0 text-zinc-400" />
                            <span className="truncate">{item.teacher}</span>
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
