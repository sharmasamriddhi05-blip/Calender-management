import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Check } from 'lucide-react';
import { Goal, GoalCategory, GoalMilestone } from '../../types';
import { getTodayDateString } from '../../utils/dateUtils';

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (goal: Omit<Goal, 'id'> | Goal) => void;
  onDelete?: (id: string) => void;
  initialData?: Goal | null;
}

export const GoalModal: React.FC<GoalModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  initialData
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<GoalCategory>('academics');
  const [targetDate, setTargetDate] = useState(getTodayDateString());
  const [icon, setIcon] = useState('🎯');
  const [milestones, setMilestones] = useState<GoalMilestone[]>([]);
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setCategory(initialData.category);
      setTargetDate(initialData.targetDate);
      setIcon(initialData.icon || '🎯');
      setMilestones(initialData.milestones || []);
    } else {
      setTitle('');
      setDescription('');
      setCategory('academics');
      setTargetDate(getTodayDateString());
      setIcon('🎯');
      setMilestones([]);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneTitle.trim()) return;
    setMilestones(prev => [
      ...prev,
      { id: `m-${Date.now()}`, title: newMilestoneTitle.trim(), completed: false }
    ]);
    setNewMilestoneTitle('');
  };

  const handleToggleMilestone = (id: string) => {
    setMilestones(prev =>
      prev.map(m => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  const handleDeleteMilestone = (id: string) => {
    setMilestones(prev => prev.filter(m => m.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const completedCount = milestones.filter(m => m.completed).length;
    const progress = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : (initialData?.progress || 0);

    if (initialData) {
      onSave({
        ...initialData,
        title: title.trim(),
        description: description.trim(),
        category,
        targetDate,
        icon,
        progress,
        milestones
      });
    } else {
      onSave({
        title: title.trim(),
        description: description.trim(),
        category,
        targetDate,
        icon,
        progress,
        milestones,
        coverColor: 'from-blue-500/20 to-purple-500/20'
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
        className="w-full max-w-lg bg-white dark:bg-[#202022] rounded-xl shadow-modal border border-zinc-200 dark:border-zinc-700/80 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {initialData ? 'Edit Yearly Goal' : 'Create Yearly Goal'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-12">
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Icon</label>
              <input
                type="text"
                value={icon}
                onChange={e => setIcon(e.target.value)}
                className="w-full px-2 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-center text-lg"
              />
            </div>
            <div className="flex-1">
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Goal Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Score 9.0+ SGPA in Semester 5"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Purpose / Why</label>
            <textarea
              rows={2}
              placeholder="Why is this goal important to you this year?"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as GoalCategory)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              >
                <option value="career">Career</option>
                <option value="academics">Academics</option>
                <option value="health">Health</option>
                <option value="finance">Finance</option>
                <option value="personal">Personal</option>
                <option value="travel">Travel</option>
              </select>
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Target Date</label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={e => setTargetDate(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Milestones */}
          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1.5">
              Milestones ({milestones.filter(m => m.completed).length}/{milestones.length})
            </label>

            <div className="space-y-1.5 mb-2 max-h-36 overflow-y-auto">
              {milestones.map(m => (
                <div
                  key={m.id}
                  className="flex items-center justify-between p-1.5 rounded-md bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800"
                >
                  <div
                    onClick={() => handleToggleMilestone(m.id)}
                    className="flex items-center gap-2 cursor-pointer select-none min-w-0"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 ${
                        m.completed ? 'bg-emerald-500 text-white' : 'border border-zinc-300 dark:border-zinc-600'
                      }`}
                    >
                      {m.completed && <Check size={10} strokeWidth={3} />}
                    </div>
                    <span className={`truncate ${m.completed ? 'line-through text-zinc-400' : 'text-zinc-800 dark:text-zinc-200'}`}>
                      {m.title}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteMilestone(m.id)}
                    className="text-zinc-400 hover:text-rose-500 p-0.5"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                placeholder="Add milestone step..."
                value={newMilestoneTitle}
                onChange={e => setNewMilestoneTitle(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddMilestone(e);
                  }
                }}
                className="flex-1 px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 text-xs"
              />
              <button
                type="button"
                onClick={handleAddMilestone}
                className="px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium"
              >
                <Plus size={13} />
              </button>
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
                <span>Delete Goal</span>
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
                {initialData ? 'Update Goal' : 'Save Goal'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
