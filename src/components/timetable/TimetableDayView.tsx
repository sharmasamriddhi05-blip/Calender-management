import React, { useState } from 'react';
import { Clock, MapPin, User, FileText, Plus, AlertCircle } from 'lucide-react';
import { TimetableClass, DayOfWeek } from '../../types';
import { getCurrentDayOfWeek, getCurrentTimeHHMM, isTimeInRange } from '../../utils/dateUtils';

interface TimetableDayViewProps {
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

export const TimetableDayView: React.FC<TimetableDayViewProps> = ({
  classes,
  onSelectClass,
  onAddClassOnDay
}) => {
  const currentDay = getCurrentDayOfWeek();
  const initialDay: DayOfWeek = currentDay === 'sun' ? 'mon' : currentDay;
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(initialDay);
  const currentTime = getCurrentTimeHHMM();

  const dayClasses = classes
    .filter(c => c.day === selectedDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="space-y-4">
      {/* Day Selector Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl max-w-xl overflow-x-auto">
        {DAYS.map(d => {
          const isSelected = selectedDay === d.id;
          const isToday = currentDay === d.id;
          return (
            <button
              key={d.id}
              onClick={() => setSelectedDay(d.id)}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                isSelected
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <span>{d.label}</span>
              {isToday && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Action bar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-zinc-500 font-medium">
          {dayClasses.length} lectures scheduled for {DAYS.find(d => d.id === selectedDay)?.label}
        </span>
        <button
          onClick={() => onAddClassOnDay(selectedDay)}
          className="flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
        >
          <Plus size={13} />
          <span>Add Lecture</span>
        </button>
      </div>

      {/* Day Timeline */}
      <div className="bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 p-6 shadow-xs">
        {dayClasses.length === 0 ? (
          <div className="py-12 text-center text-zinc-400">
            <p className="text-xs font-medium">No classes scheduled on this day</p>
            <button
              onClick={() => onAddClassOnDay(selectedDay)}
              className="mt-3 px-3 py-1.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-xs font-medium"
            >
              + Add Class
            </button>
          </div>
        ) : (
          <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 space-y-6 py-2">
            {dayClasses.map((item, idx) => {
              const isNow = currentDay === selectedDay && isTimeInRange(currentTime, item.startTime, item.endTime);
              const prev = idx > 0 ? dayClasses[idx - 1] : null;
              const hasGap = prev && prev.endTime < item.startTime;

              return (
                <React.Fragment key={item.id}>
                  {hasGap && (
                    <div className="ml-6 p-2 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/30 text-xs text-emerald-700 dark:text-emerald-400 flex items-center justify-between">
                      <span className="font-medium">☕ Free Period ({prev.endTime} – {item.startTime})</span>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-500">Self-study / Library</span>
                    </div>
                  )}

                  <div className="relative ml-6">
                    {/* Node marker on timeline */}
                    <div
                      className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-white dark:bg-zinc-900 transition-colors ${
                        isNow ? 'border-emerald-500 bg-emerald-500 ring-4 ring-emerald-500/20' : 'border-zinc-400 dark:border-zinc-600'
                      }`}
                    />

                    <div
                      onClick={() => onSelectClass(item)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all hover:border-zinc-300 dark:hover:border-zinc-700 ${
                        isNow
                          ? 'border-emerald-500/70 bg-emerald-50/30 dark:bg-emerald-950/20 shadow-xs'
                          : 'border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-800/30'
                      }`}
                      style={{ borderLeftWidth: 4, borderLeftColor: item.color }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {item.subject}
                            </h4>
                            <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300">
                              {item.code}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1">
                            <Clock size={12} className="text-zinc-400" />
                            {item.startTime} - {item.endTime}
                          </span>

                          {isNow && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider animate-pulse">
                              NOW
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-100 dark:border-zinc-800/60">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-zinc-400" />
                          <span>{item.room}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User size={13} className="text-zinc-400" />
                          <span>{item.teacher}</span>
                        </div>
                        {item.notes && (
                          <div className="flex items-center gap-1.5 col-span-2 md:col-span-1 truncate italic text-zinc-500">
                            <FileText size={13} className="text-zinc-400 shrink-0" />
                            <span className="truncate">{item.notes}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
