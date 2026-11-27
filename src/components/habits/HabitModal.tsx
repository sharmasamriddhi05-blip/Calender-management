import React, { useState, useEffect } from 'react';
import { X, Trash2 } from 'lucide-react';
import { Habit } from '../../types';

interface HabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'> | Habit) => void;
  onDelete?: (id: string) => void;
  initialData?: Habit | null;
}

const PRESET_ICONS = ['💻', '🏋️', '📚', '😴', '💧', '✍️', '🧘', '🏃', '🥦', '🎯'];

export const HabitModal: React.FC<HabitModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData
}) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('⚡');
  const [category, setCategory] = useState('Personal');
  const [targetDaysPerWeek, setTargetDaysPerWeek] = useState(7);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setIcon(initialData.icon);
      setCategory(initialData.category);
      setTargetDaysPerWeek(initialData.targetDaysPerWeek);
    } else {
      setName('');
      setIcon('⚡');
      setCategory('Personal');
      setTargetDaysPerWeek(7);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (initialData) {
      onSave({
        ...initialData,
        name: name.trim(),
        icon,
        category,
        targetDaysPerWeek
      });
    } else {
      onSave({
        name: name.trim(),
        icon,
        category,
        targetDaysPerWeek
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
            {initialData ? 'Edit Habit' : 'Create New Habit'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Habit Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Daily LeetCode Problem"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1.5">Choose Icon / Emoji</label>
            <div className="flex items-center gap-1.5 flex-wrap">
              {PRESET_ICONS.map(i => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIcon(i)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-base border transition-all ${
                    icon === i
                      ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-100 dark:bg-zinc-800 scale-110 shadow-xs'
                      : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
              <input
                type="text"
                placeholder="Coding, Fitness, Health"
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Target Days / Week</label>
              <select
                value={targetDaysPerWeek}
                onChange={e => setTargetDaysPerWeek(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              >
                {[7, 6, 5, 4, 3, 2, 1].map(num => (
                  <option key={num} value={num}>
                    {num} days per week
                  </option>
                ))}
              </select>
            </div>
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
                <span>Delete Habit</span>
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
                {initialData ? 'Update Habit' : 'Save Habit'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
