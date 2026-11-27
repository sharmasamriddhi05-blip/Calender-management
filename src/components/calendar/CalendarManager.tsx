import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CalendarEvent } from '../../types';
import { MonthCalendarView } from './MonthCalendarView';
import { WeekCalendarView } from './WeekCalendarView';
import { CalendarEventModal } from './CalendarEventModal';
import { getTodayDateString, getCountdownDays } from '../../utils/dateUtils';

export const CalendarManager: React.FC = () => {
  const {
    events,
    timetable,
    addEvent,
    updateEvent,
    deleteEvent,
    syncTimetableWithCalendar,
    setSyncTimetableWithCalendar
  } = useApp();

  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [defaultDateForAdd, setDefaultDateForAdd] = useState<string>(getTodayDateString());

  const monthName = currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  const handlePrev = () => {
    const d = new Date(currentDate);
    if (viewMode === 'month') {
      d.setMonth(d.getMonth() - 1);
    } else {
      d.setDate(d.getDate() - 7);
    }
    setCurrentDate(d);
  };

  const handleNext = () => {
    const d = new Date(currentDate);
    if (viewMode === 'month') {
      d.setMonth(d.getMonth() + 1);
    } else {
      d.setDate(d.getDate() + 7);
    }
    setCurrentDate(d);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleSelectDate = (dateStr: string) => {
    setSelectedEvent(null);
    setDefaultDateForAdd(dateStr);
    setIsModalOpen(true);
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (evt: Omit<CalendarEvent, 'id'> | CalendarEvent) => {
    if ('id' in evt) {
      updateEvent(evt as CalendarEvent);
    } else {
      addEvent(evt);
    }
  };

  const todayStr = getTodayDateString();
  const upcomingEventsList = events
    .filter(e => e.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <CalendarIcon size={20} />
            <span>Calendar & Deadlines</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Keep track of assignment deadlines, exams, campus events, and personal milestones.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Sync Timetable Toggle */}
          <label className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={syncTimetableWithCalendar}
              onChange={e => setSyncTimetableWithCalendar(e.target.checked)}
              className="rounded text-zinc-900 focus:ring-0"
            />
            <span>Sync Timetable</span>
          </label>

          {/* View mode toggle */}
          <div className="flex items-center p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
            <button
              onClick={() => setViewMode('month')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                viewMode === 'month'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                viewMode === 'week'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
              }`}
            >
              Week
            </button>
          </div>

          {/* Month / Week Navigation */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg">
            <button
              onClick={handlePrev}
              className="p-1 rounded hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              onClick={handleToday}
              className="px-2 py-0.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors"
            >
              Today
            </button>
            <button
              onClick={handleNext}
              className="p-1 rounded hover:bg-white dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition-colors"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <button
            onClick={() => handleSelectDate(getTodayDateString())}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-medium shadow-sm transition-all"
          >
            <Plus size={14} />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* Month Title */}
      <div className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
        {monthName}
      </div>

      {/* Main Grid & Upcoming list layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          {viewMode === 'month' ? (
            <MonthCalendarView
              currentDate={currentDate}
              events={events}
              timetable={timetable}
              syncTimetable={syncTimetableWithCalendar}
              onSelectDate={handleSelectDate}
              onSelectEvent={handleSelectEvent}
            />
          ) : (
            <WeekCalendarView
              currentDate={currentDate}
              events={events}
              timetable={timetable}
              syncTimetable={syncTimetableWithCalendar}
              onSelectDate={handleSelectDate}
              onSelectEvent={handleSelectEvent}
            />
          )}
        </div>

        {/* Upcoming events sidebar */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              Upcoming Schedule ({upcomingEventsList.length})
            </h3>

            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {upcomingEventsList.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-400">
                  No upcoming events scheduled
                </div>
              ) : (
                upcomingEventsList.map(evt => {
                  const { text, days } = getCountdownDays(evt.date);
                  const isUrgent = days <= 3;

                  return (
                    <div
                      key={evt.id}
                      onClick={() => handleSelectEvent(evt)}
                      className="p-3 rounded-lg border border-zinc-100 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50/40 dark:bg-zinc-800/20 cursor-pointer transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {evt.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-500">
                            <span>{evt.date}</span>
                            {evt.startTime && <span>• {evt.startTime}</span>}
                          </div>
                          {evt.location && (
                            <div className="flex items-center gap-1 text-[10px] text-zinc-400 mt-1 truncate">
                              <MapPin size={10} />
                              <span className="truncate">{evt.location}</span>
                            </div>
                          )}
                        </div>

                        <span
                          className={`text-[9px] px-2 py-0.5 rounded-full font-bold font-mono shrink-0 ${
                            isUrgent ? 'bg-rose-500 text-white' : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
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
        </div>
      </div>

      {/* Event Modal */}
      <CalendarEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        onDelete={deleteEvent}
        initialData={selectedEvent}
        defaultDate={defaultDateForAdd}
      />
    </div>
  );
};
