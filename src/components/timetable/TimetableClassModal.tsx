import React, { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { TimetableClass, DayOfWeek } from '../../types';

interface TimetableClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (classItem: Omit<TimetableClass, 'id'> | TimetableClass) => void;
  onDelete?: (id: string) => void;
  initialData?: TimetableClass | null;
  defaultDay?: DayOfWeek;
}

const PASTEL_COLORS = [
  '#10B981', // Emerald
  '#0EA5E9', // Sky Blue
  '#8B5CF6', // Violet
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#6366F1', // Indigo
  '#14B8A6', // Teal
  '#F43F5E', // Rose
];

export const TimetableClassModal: React.FC<TimetableClassModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData,
  defaultDay = 'mon'
}) => {
  const [subject, setSubject] = useState('');
  const [code, setCode] = useState('');
  const [teacher, setTeacher] = useState('');
  const [room, setRoom] = useState('');
  const [day, setDay] = useState<DayOfWeek>(defaultDay);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:30');
  const [color, setColor] = useState(PASTEL_COLORS[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialData) {
      setSubject(initialData.subject);
      setCode(initialData.code);
      setTeacher(initialData.teacher);
      setRoom(initialData.room);
      setDay(initialData.day);
      setStartTime(initialData.startTime);
      setEndTime(initialData.endTime);
      setColor(initialData.color);
      setNotes(initialData.notes || '');
    } else {
      setSubject('');
      setCode('');
      setTeacher('');
      setRoom('');
      setDay(defaultDay);
      setStartTime('09:00');
      setEndTime('10:30');
      setColor(PASTEL_COLORS[0]);
      setNotes('');
    }
  }, [initialData, defaultDay, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    if (initialData) {
      onSave({
        ...initialData,
        subject: subject.trim(),
        code: code.trim() || 'CS-101',
        teacher: teacher.trim() || 'Faculty',
        room: room.trim() || 'Room 101',
        day,
        startTime,
        endTime,
        color,
        notes: notes.trim()
      });
    } else {
      onSave({
        subject: subject.trim(),
        code: code.trim() || 'CS-101',
        teacher: teacher.trim() || 'Faculty',
        room: room.trim() || 'Room 101',
        day,
        startTime,
        endTime,
        color,
        notes: notes.trim()
      });
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-[#202022] rounded-xl shadow-modal border border-zinc-200 dark:border-zinc-700/80 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {initialData ? 'Edit Class Lecture' : 'Add New Class Lecture'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Subject Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Data Structures & Algorithms"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Subject Code</label>
              <input
                type="text"
                placeholder="CS-301"
                value={code}
                onChange={e => setCode(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Professor / Instructor</label>
              <input
                type="text"
                placeholder="Dr. Sharma"
                value={teacher}
                onChange={e => setTeacher(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Room / Lab Number</label>
              <input
                type="text"
                placeholder="CS Block LH-2"
                value={room}
                onChange={e => setRoom(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Day of Week</label>
              <select
                value={day}
                onChange={e => setDay(e.target.value as DayOfWeek)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              >
                <option value="mon">Monday</option>
                <option value="tue">Tuesday</option>
                <option value="wed">Wednesday</option>
                <option value="thu">Thursday</option>
                <option value="fri">Friday</option>
                <option value="sat">Saturday</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1.5">Color Tag</label>
            <div className="flex items-center gap-2">
              {PASTEL_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    color === c ? 'border-zinc-900 dark:border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Notes / Links (Optional)</label>
            <textarea
              rows={2}
              placeholder="e.g. Lab manual link, prerequisite chapters..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 resize-none"
            />
          </div>

          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            {initialData && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(initialData.id);
                  onClose();
                }}
                className="flex items-center gap-1 text-rose-500 hover:text-rose-600 font-medium"
              >
                <Trash2 size={13} />
                <span>Delete Class</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 font-medium shadow-sm"
              >
                {initialData ? 'Update Class' : 'Add Class'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
