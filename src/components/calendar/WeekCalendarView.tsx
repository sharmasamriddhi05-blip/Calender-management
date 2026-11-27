import React from 'react';
import { CalendarEvent, TimetableClass } from '../../types';
import { getWeekDates } from '../../utils/dateUtils';

interface WeekCalendarViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  timetable: TimetableClass[];
  syncTimetable: boolean;
  onSelectDate: (dateStr: string) => void;
  onSelectEvent: (event: CalendarEvent) => void;
}

const HOURS = [
  '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00'
];

export const WeekCalendarView: React.FC<WeekCalendarViewProps> = ({
  currentDate,
  events,
  timetable,
  syncTimetable,
  onSelectDate,
  onSelectEvent
}) => {
  const weekDays = getWeekDates(currentDate);

  return (
    <div className="bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs overflow-x-auto">
      <div className="min-w-[700px]">
        {/* Header with week days */}
        <div className="grid grid-cols-8 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40 sticky top-0 z-10">
          <div className="py-3 px-2 text-center text-xs font-mono text-zinc-400 border-r border-zinc-100 dark:border-zinc-800">
            Time
          </div>
          {weekDays.map(day => (
            <div
              key={day.date}
              onClick={() => onSelectDate(day.date)}
              className={`py-2 px-1 text-center cursor-pointer transition-colors ${
                day.isToday ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : 'hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <div className="text-[11px] font-medium text-zinc-500 uppercase">{day.dayName}</div>
              <div
                className={`text-sm font-bold w-6 h-6 mx-auto rounded-full flex items-center justify-center mt-0.5 ${
                  day.isToday ? 'bg-emerald-500 text-white' : 'text-zinc-800 dark:text-zinc-200'
                }`}
              >
                {day.dayNumber}
              </div>
            </div>
          ))}
        </div>

        {/* Time slots grid */}
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {HOURS.map(hour => (
            <div key={hour} className="grid grid-cols-8 min-h-14">
              <div className="py-2 px-2 text-right text-[11px] font-mono text-zinc-400 border-r border-zinc-100 dark:border-zinc-800 select-none">
                {hour}
              </div>

              {weekDays.map(day => {
                const hourPrefix = hour.slice(0, 2);

                // Events in this hour
                const matchingEvents = events.filter(
                  e => e.date === day.date && (e.startTime?.startsWith(hourPrefix) || (!e.startTime && hour === '09:00'))
                );

                // Timetable classes in this hour
                const matchingClasses = syncTimetable && day.dayOfWeek !== 'sun'
                  ? timetable.filter(c => c.day === day.dayOfWeek && c.startTime.startsWith(hourPrefix))
                  : [];

                return (
                  <div
                    key={`${day.date}-${hour}`}
                    onClick={() => onSelectDate(day.date)}
                    className="p-1 border-r border-zinc-100 dark:border-zinc-800/60 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20 cursor-pointer space-y-1 relative"
                  >
                    {/* Events */}
                    {matchingEvents.map(evt => (
                      <div
                        key={evt.id}
                        onClick={e => {
                          e.stopPropagation();
                          onSelectEvent(evt);
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 truncate"
                        title={evt.title}
                      >
                        {evt.title}
                      </div>
                    ))}

                    {/* Classes */}
                    {matchingClasses.map(cls => (
                      <div
                        key={cls.id}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 truncate"
                        title={`${cls.subject} (${cls.room})`}
                      >
                        📖 {cls.subject}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
