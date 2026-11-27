import React from 'react';
import { Calendar, ChevronRight, AlertTriangle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getCountdownDays, getTodayDateString } from '../../utils/dateUtils';
import { CalendarEvent } from '../../types';

export const UpcomingDeadlinesWidget: React.FC = () => {
  const { events, setActiveTab } = useApp();
  const todayStr = getTodayDateString();

  // Filter events from today onwards, sorted by date
  const upcomingEvents = events
    .filter(e => e.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  const getCategoryBadge = (cat: CalendarEvent['category']) => {
    switch (cat) {
      case 'exam':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-semibold">Exam</span>;
      case 'deadline':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-semibold">Deadline</span>;
      case 'assignment':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold">Assignment</span>;
      default:
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-medium capitalize">{cat}</span>;
    }
  };

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-rose-500" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Upcoming Deadlines & Exams
          </h3>
        </div>
        <button
          onClick={() => setActiveTab('calendar')}
          className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-0.5 transition-colors"
        >
          <span>Calendar</span>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 max-h-56 pr-1">
        {upcomingEvents.length === 0 ? (
          <div className="py-6 text-center text-xs text-zinc-400">
            No upcoming deadlines in the next 14 days!
          </div>
        ) : (
          upcomingEvents.map(evt => {
            const { text, days } = getCountdownDays(evt.date);
            const isUrgent = days <= 3;

            return (
              <div
                key={evt.id}
                className={`p-2.5 rounded-lg border transition-all ${
                  isUrgent
                    ? 'border-rose-200/60 dark:border-rose-900/30 bg-rose-50/20 dark:bg-rose-950/10'
                    : 'border-zinc-100 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-800/30'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {evt.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      {getCategoryBadge(evt.category)}
                      {evt.startTime && (
                        <span className="text-[10px] text-zinc-400 flex items-center gap-0.5 font-mono">
                          <Clock size={10} /> {evt.startTime}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold font-mono shrink-0 ${
                      isUrgent
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {text}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
