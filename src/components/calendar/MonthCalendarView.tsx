import React from 'react';
import { CalendarEvent, TimetableClass, DayOfWeek } from '../../types';
import { getTodayDateString } from '../../utils/dateUtils';

interface MonthCalendarViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  timetable: TimetableClass[];
  syncTimetable: boolean;
  onSelectDate: (dateStr: string) => void;
  onSelectEvent: (event: CalendarEvent) => void;
}

const getCategoryColor = (cat: CalendarEvent['category']): string => {
  switch (cat) {
    case 'exam': return 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900';
    case 'deadline': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900';
    case 'assignment': return 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900';
    case 'birthday': return 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-900';
    case 'event': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900';
    case 'personal': return 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-900';
  }
};

export const MonthCalendarView: React.FC<MonthCalendarViewProps> = ({
  currentDate,
  events,
  timetable,
  syncTimetable,
  onSelectDate,
  onSelectEvent
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getTodayDateString();

  // Create grid cells
  const dayCells = [];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayOfWeekMap: (DayOfWeek | 'sun')[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

  // Leading empty cells
  for (let i = 0; i < firstDayOfMonth; i++) {
    dayCells.push(null);
  }

  // Days in month
  for (let d = 1; d <= daysInMonth; d++) {
    dayCells.push(d);
  }

  return (
    <div className="bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs overflow-hidden">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
        {daysOfWeek.map((day, idx) => (
          <div
            key={day}
            className={`py-2 text-center text-xs font-semibold uppercase tracking-wider ${
              idx === 0 || idx === 6 ? 'text-zinc-400' : 'text-zinc-600 dark:text-zinc-300'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y divide-zinc-100 dark:divide-zinc-800">
        {dayCells.map((dayNum, idx) => {
          if (dayNum === null) {
            return (
              <div
                key={`empty-${idx}`}
                className="min-h-24 p-1.5 bg-zinc-50/20 dark:bg-zinc-900/10 pointer-events-none"
              />
            );
          }

          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
          const isToday = dateStr === todayStr;
          const dayDate = new Date(year, month, dayNum);
          const dayOfWeek = dayOfWeekMap[dayDate.getDay()];

          // Matching events
          const dayEvents = events.filter(e => e.date === dateStr);

          // Matching timetable classes if synced
          const syncedClasses = syncTimetable && dayOfWeek !== 'sun'
            ? timetable.filter(c => c.day === dayOfWeek)
            : [];

          return (
            <div
              key={dateStr}
              onClick={() => onSelectDate(dateStr)}
              className={`min-h-24 p-1.5 transition-colors cursor-pointer group flex flex-col justify-between ${
                isToday
                  ? 'bg-emerald-50/20 dark:bg-emerald-950/10 font-semibold'
                  : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-800/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs w-5 h-5 flex items-center justify-center rounded-full ${
                      isToday
                        ? 'bg-emerald-500 text-white font-bold'
                        : 'text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white'
                    }`}
                  >
                    {dayNum}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 text-[10px] text-zinc-400 transition-opacity">
                    + Add
                  </span>
                </div>

                {/* Events list */}
                <div className="space-y-1">
                  {dayEvents.slice(0, 3).map(evt => (
                    <div
                      key={evt.id}
                      onClick={e => {
                        e.stopPropagation();
                        onSelectEvent(evt);
                      }}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-medium border truncate transition-transform hover:scale-[1.02] ${getCategoryColor(
                        evt.category
                      )}`}
                      title={`${evt.title} (${evt.category})`}
                    >
                      {evt.startTime ? `${evt.startTime} ` : ''}{evt.title}
                    </div>
                  ))}

                  {/* Synced timetable preview pill */}
                  {syncedClasses.length > 0 && dayEvents.length < 3 && (
                    <div className="px-1.5 py-0.2 rounded text-[9px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 truncate font-mono">
                      📚 {syncedClasses.length} lectures
                    </div>
                  )}

                  {dayEvents.length > 3 && (
                    <div className="text-[9px] text-zinc-400 font-mono px-1">
                      +{dayEvents.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
