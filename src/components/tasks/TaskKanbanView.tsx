import React from 'react';
import { Plus, Clock, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Task, TaskStatus } from '../../types';
import { getTodayDateString } from '../../utils/dateUtils';

interface TaskKanbanViewProps {
  tasks: Task[];
  onUpdateStatus: (taskId: string, newStatus: TaskStatus) => void;
  onSelectTask: (task: Task) => void;
  onAddTaskInColumn: (status: TaskStatus) => void;
}

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'todo', title: 'Not Started', color: 'border-zinc-300 dark:border-zinc-700' },
  { id: 'in_progress', title: 'In Progress', color: 'border-blue-400 dark:border-blue-600' },
  { id: 'completed', title: 'Completed', color: 'border-emerald-400 dark:border-emerald-600' }
];

export const TaskKanbanView: React.FC<TaskKanbanViewProps> = ({
  tasks,
  onUpdateStatus,
  onSelectTask,
  onAddTaskInColumn
}) => {
  const todayStr = getTodayDateString();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 select-none">
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.id);

        return (
          <div
            key={col.id}
            className="flex flex-col bg-zinc-50/60 dark:bg-[#1E1E20] border border-zinc-200/80 dark:border-zinc-800 rounded-xl p-3 min-h-[500px]"
          >
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {col.title}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 font-mono">
                  {colTasks.length}
                </span>
              </div>

              <button
                onClick={() => onAddTaskInColumn(col.id)}
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-700 transition-colors"
                title={`Add task to ${col.title}`}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Task Cards */}
            <div className="flex-1 space-y-2.5 overflow-y-auto">
              {colTasks.length === 0 ? (
                <div className="h-32 flex flex-col items-center justify-center text-xs text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                  No tasks
                </div>
              ) : (
                colTasks.map(task => {
                  const isOverdue = task.dueDate < todayStr && task.status !== 'completed';
                  const subtasksCount = task.subtasks.length;
                  const subtasksDone = task.subtasks.filter(s => s.completed).length;

                  return (
                    <div
                      key={task.id}
                      onClick={() => onSelectTask(task)}
                      className="p-3 bg-white dark:bg-[#262628] rounded-lg border border-zinc-200/70 dark:border-zinc-700/80 shadow-xs hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer transition-all space-y-2 group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                          {task.title}
                        </h4>
                      </div>

                      {task.description && (
                        <p className="text-[11px] text-zinc-400 line-clamp-2">
                          {task.description}
                        </p>
                      )}

                      {/* Card meta */}
                      <div className="flex items-center justify-between text-[10px] pt-1 border-t border-zinc-100 dark:border-zinc-800">
                        <div className="flex items-center gap-1.5">
                          <span className="capitalize px-1.5 py-0.2 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                            {task.category}
                          </span>
                          {subtasksCount > 0 && (
                            <span className="font-mono text-zinc-400">
                              {subtasksDone}/{subtasksCount}
                            </span>
                          )}
                        </div>

                        <span className={`font-mono ${isOverdue ? 'text-rose-500 font-semibold' : 'text-zinc-400'}`}>
                          {task.dueDate}
                        </span>
                      </div>

                      {/* Status movement controls */}
                      <div className="flex items-center justify-end gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {col.id !== 'todo' && (
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              onUpdateStatus(task.id, col.id === 'completed' ? 'in_progress' : 'todo');
                            }}
                            className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                            title="Move back"
                          >
                            <ArrowLeft size={12} />
                          </button>
                        )}
                        {col.id !== 'completed' && (
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              onUpdateStatus(task.id, col.id === 'todo' ? 'in_progress' : 'completed');
                            }}
                            className="p-1 rounded text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                            title="Move forward"
                          >
                            <ArrowRight size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
