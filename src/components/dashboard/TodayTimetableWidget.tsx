import React from 'react';
import { Clock, MapPin, User, ChevronRight, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getCurrentDayOfWeek, getCurrentTimeHHMM, isTimeInRange } from '../../utils/dateUtils';
import { TimetableClass } from '../../types';

export const TodayTimetableWidget: React.FC = () => {
  const { timetable, setActiveTab, openQuickAddModal } = useApp();
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTimeHHMM();

  // If Sunday, default to viewing Monday classes
  const targetDay = currentDay === 'sun' ? 'mon' : currentDay;
  const todayClasses = timetable
    .filter(c => c.day === targetDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  // Find active lecture
  const activeClass = currentDay !== 'sun'
    ? todayClasses.find(c => isTimeInRange(currentTime, c.startTime, c.endTime))
    : null;

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 mb-3">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-zinc-600 dark:text-zinc-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            {currentDay === 'sun' ? "Sunday (Previewing Monday)" : "Today's Timetable"}
          </h3>
        </div>
        <button
          onClick={() => setActiveTab('timetable')}
          className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-0.5 transition-colors"
        >
          <span>Full Schedule</span>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Content list */}
      {todayClasses.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-zinc-400">
          <Sparkles size={24} className="mb-2 text-zinc-300 dark:text-zinc-600" />
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">No classes scheduled for today!</p>
          <p className="text-[11px] text-zinc-400 mt-0.5">Enjoy your free day or add a lecture slot.</p>
          <button
            onClick={() => openQuickAddModal('class')}
            className="mt-3 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            + Add Class
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2.5 max-h-72 pr-1">
          {todayClasses.map((item, idx) => {
            const isNow = activeClass?.id === item.id;
            const prevItem = idx > 0 ? todayClasses[idx - 1] : null;
            const hasFreeGap = prevItem && prevItem.endTime < item.startTime;

            return (
              <React.Fragment key={item.id}>
                {/* Free Period Detection Callout */}
                {hasFreeGap && (
                  <div className="px-3 py-1.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-800/30 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center justify-between">
                    <span className="font-medium flex items-center gap-1">
                      ☕ Free Period ({prevItem.endTime} – {item.startTime})
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-500">Good time for library / gym</span>
                  </div>
                )}

                <div
                  className={`p-3 rounded-lg border transition-all relative overflow-hidden ${
                    isNow
                      ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/20 shadow-xs'
                      : 'border-zinc-200/70 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-800/30 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                          {item.subject}
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                          {item.code}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin size={11} className="text-zinc-400" />
                          {item.room}
                        </span>
                        <span className="flex items-center gap-1 truncate">
                          <User size={11} className="text-zinc-400" />
                          {item.teacher}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[11px] font-mono font-medium text-zinc-700 dark:text-zinc-300">
                        {item.startTime} - {item.endTime}
                      </div>

                      {isNow && (
                        <span className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider animate-pulse">
                          ● NOW
                        </span>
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
  );
};
