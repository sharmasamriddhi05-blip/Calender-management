import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Check,
  ChevronRight,
  Plus,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getTodayDateString } from '../../utils/dateUtils';
import { Task } from '../../types';

export const TodayTasksWidget: React.FC = () => {
  const { tasks, toggleTaskCompletion, addTask, setActiveTab } = useApp();
  const [quickTitle, setQuickTitle] = useState('');
  const todayStr = getTodayDateString();

  // Show tasks due today, or active tasks
  const relevantTasks = tasks
    .filter(t => t.dueDate <= todayStr || t.status === 'in_progress')
    .slice(0, 6);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    addTask({
      title: quickTitle.trim(),
      priority: 'medium',
      category: 'college',
      status: 'todo',
      dueDate: todayStr,
      subtasks: []
    });
    setQuickTitle('');
  };

  const getPriorityBadge = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-medium">High</span>;
      case 'medium':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-medium">Med</span>;
      case 'low':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-medium">Low</span>;
    }
  };

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 mb-3">
        <div className="flex items-center gap-2">
          <CheckSquare size={16} className="text-zinc-600 dark:text-zinc-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Today's Priority Tasks
          </h3>
        </div>
        <button
          onClick={() => setActiveTab('tasks')}
          className="text-xs text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-0.5 transition-colors"
        >
          <span>All Tasks</span>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Inline Quick Add Form */}
      <form onSubmit={handleQuickAdd} className="mb-3 flex items-center gap-2">
        <input
          type="text"
          placeholder="+ Add task for today and press Enter..."
          value={quickTitle}
          onChange={e => setQuickTitle(e.target.value)}
          className="flex-1 px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 rounded-lg text-xs outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
        />
        <button
          type="submit"
          className="p-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white transition-colors"
          title="Add task"
        >
          <Plus size={14} />
        </button>
      </form>

      {/* Task items list */}
      <div className="flex-1 overflow-y-auto space-y-1.5 max-h-64 pr-1">
        {relevantTasks.length === 0 ? (
          <div className="py-8 text-center text-xs text-zinc-400">
            No pending tasks for today. You're all caught up! 🎉
          </div>
        ) : (
          relevantTasks.map(task => {
            const isDone = task.status === 'completed';
            const isOverdue = task.dueDate < todayStr && !isDone;
            const subtaskCount = task.subtasks.length;
            const completedSubtasks = task.subtasks.filter(s => s.completed).length;

            return (
              <div
                key={task.id}
                className={`flex items-start justify-between gap-3 p-2.5 rounded-lg border transition-all ${
                  isDone
                    ? 'bg-zinc-50/50 dark:bg-zinc-900/30 border-transparent text-zinc-400'
                    : 'bg-white dark:bg-[#202022] border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <button
                    onClick={() => toggleTaskCompletion(task.id)}
                    className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center transition-colors shrink-0 ${
                      isDone
                        ? 'bg-emerald-500 text-white'
                        : 'border border-zinc-300 dark:border-zinc-600 hover:border-zinc-400'
                    }`}
                  >
                    {isDone ? <Check size={12} strokeWidth={3} /> : null}
                  </button>

                  <div className="min-w-0">
                    <p
                      className={`text-xs font-medium truncate ${
                        isDone
                          ? 'line-through text-zinc-400 dark:text-zinc-500'
                          : 'text-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {task.title}
                    </p>

                    <div className="flex items-center gap-2 mt-1">
                      {getPriorityBadge(task.priority)}

                      {subtaskCount > 0 && (
                        <span className="text-[10px] text-zinc-400 font-mono">
                          {completedSubtasks}/{subtaskCount} subtasks
                        </span>
                      )}

                      {isOverdue && (
                        <span className="text-[10px] text-rose-500 flex items-center gap-0.5">
                          <AlertCircle size={10} /> Overdue
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {task.dueTime && (
                  <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                    {task.dueTime}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
