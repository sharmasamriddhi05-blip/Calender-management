import React, { useState } from 'react';
import { Plus, Grid, List, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TimetableClass, DayOfWeek } from '../../types';
import { TimetableWeeklyGrid } from './TimetableWeeklyGrid';
import { TimetableDayView } from './TimetableDayView';
import { TimetableClassModal } from './TimetableClassModal';

export const TimetableManager: React.FC = () => {
  const { timetable, addClass, updateClass, deleteClass } = useApp();
  const [viewMode, setViewMode] = useState<'weekly' | 'daily'>('weekly');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<TimetableClass | null>(null);
  const [defaultDayForAdd, setDefaultDayForAdd] = useState<DayOfWeek>('mon');

  const handleOpenAdd = (day: DayOfWeek = 'mon') => {
    setSelectedClass(null);
    setDefaultDayForAdd(day);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (classItem: TimetableClass) => {
    setSelectedClass(classItem);
    setIsModalOpen(true);
  };

  const handleSave = (item: Omit<TimetableClass, 'id'> | TimetableClass) => {
    if ('id' in item) {
      updateClass(item as TimetableClass);
    } else {
      addClass(item);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            College Timetable
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Manage your weekly class lectures, labs, faculty schedules, and classroom locations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
            <button
              onClick={() => setViewMode('weekly')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'weekly'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <Grid size={13} />
              <span>Weekly Grid</span>
            </button>
            <button
              onClick={() => setViewMode('daily')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'daily'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              <List size={13} />
              <span>Daily Timeline</span>
            </button>
          </div>

          {/* Add class button */}
          <button
            onClick={() => handleOpenAdd('mon')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-medium shadow-sm transition-all"
          >
            <Plus size={14} />
            <span>Add Class</span>
          </button>
        </div>
      </div>

      {/* Main Timetable View */}
      {viewMode === 'weekly' ? (
        <TimetableWeeklyGrid
          classes={timetable}
          onSelectClass={handleOpenEdit}
          onAddClassOnDay={handleOpenAdd}
        />
      ) : (
        <TimetableDayView
          classes={timetable}
          onSelectClass={handleOpenEdit}
          onAddClassOnDay={handleOpenAdd}
        />
      )}

      {/* Class Modal */}
      <TimetableClassModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteClass}
        initialData={selectedClass}
        defaultDay={defaultDayForAdd}
      />
    </div>
  );
};
