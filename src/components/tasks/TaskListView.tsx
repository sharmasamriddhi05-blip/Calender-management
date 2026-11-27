import React from 'react';
import { Check, Clock, AlertCircle, ListTodo } from 'lucide-react';
import { Task } from '../../types';
import { getTodayDateString } from '../../utils/dateUtils';

interface TaskListViewProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onSelectTask: (task: Task) => void;
}

export const TaskListView: React.FC<TaskListViewProps> = ({
  tasks,
  onToggleTask,
  onSelectTask
}) => {
  const todayStr = getTodayDateString();

  const getPriorityBadge = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-semibold">High</span>;
      case 'medium':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-medium">Med</span>;
      case 'low':
        return <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-medium">Low</span>;
    }
  };

  const getCategoryBadge = (category: Task['category']) => {
    return (
      <span className="text-[10px] px-2 py-0.2 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 capitalize font-medium">
        {category}
      </span>
    );
  };

  if (tasks.length === 0) {
    return (
      <div className="py-16 text-center text-zinc-400 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800">
        <ListTodo size={32} className="mx-auto mb-2 text-zinc-300 dark:text-zinc-600" />
        <p className="text-xs font-medium">No tasks found matching your filter</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs divide-y divide-zinc-100 dark:divide-zinc-800 overflow-hidden">
      {tasks.map(task => {
        const isDone = task.status === 'completed';
        const isOverdue = task.dueDate < todayStr && !isDone;
        const subtasksCount = task.subtasks.length;
        const subtasksDone = task.subtasks.filter(s => s.completed).length;

        return (
          <div
            key={task.id}
            onClick={() => onSelectTask(task)}
            className={`p-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              isDone
                ? 'bg-zinc-50/40 dark:bg-zinc-900/20 text-zinc-400'
                : 'hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onToggleTask(task.id);
                }}
                className={`w-4 h-4 rounded flex items-center justify-center transition-colors shrink-0 ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : 'border border-zinc-300 dark:border-zinc-600 hover:border-zinc-400'
                }`}
              >
                {isDone ? <Check size={12} strokeWidth={3} /> : null}
              </button>

              <div className="min-w-0">
                <span
                  className={`text-xs font-medium block truncate ${
                    isDone
                      ? 'line-through text-zinc-400 dark:text-zinc-500'
                      : 'text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {task.title}
                </span>

                {task.description && (
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                    {task.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {getCategoryBadge(task.category)}
              {getPriorityBadge(task.priority)}

              {subtasksCount > 0 && (
                <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">
                  {subtasksDone}/{subtasksCount}
                </span>
              )}

              <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <Clock size={11} className="text-zinc-400" />
                <span className={isOverdue ? 'text-rose-500 font-semibold' : ''}>
                  {task.dueDate}
                </span>
              </div>

              {isOverdue && (
                <span className="text-rose-500" title="Overdue task">
                  <AlertCircle size={14} />
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
