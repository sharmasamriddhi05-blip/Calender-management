import React, { useState } from 'react';
import {
  Plus,
  Search,
  CheckSquare,
  LayoutList,
  Columns,
  AlertTriangle,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Task, TaskCategory, Priority, TaskStatus } from '../../types';
import { TaskListView } from './TaskListView';
import { TaskKanbanView } from './TaskKanbanView';
import { TaskModal } from './TaskModal';
import { getTodayDateString } from '../../utils/dateUtils';

export const TaskManager: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskCompletion } = useApp();

  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const todayStr = getTodayDateString();

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    // Search
    if (searchQuery.trim()) {
      const matchTitle = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDesc = task.description?.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchTitle && !matchDesc) return false;
    }
    // Category
    if (selectedCategory !== 'all' && task.category !== selectedCategory) return false;
    // Priority
    if (selectedPriority !== 'all' && task.priority !== selectedPriority) return false;
    // Status
    if (selectedStatus === 'active' && task.status === 'completed') return false;
    if (selectedStatus === 'completed' && task.status !== 'completed') return false;
    if (selectedStatus === 'today' && task.dueDate !== todayStr) return false;

    return true;
  });

  // Summary statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const overdueTasks = tasks.filter(t => t.dueDate < todayStr && t.status !== 'completed').length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const handleOpenAdd = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleSelectTask = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'createdAt'> | Task) => {
    if ('id' in taskData) {
      updateTask(taskData as Task);
    } else {
      addTask(taskData);
    }
  };

  const handleKanbanStatusUpdate = (taskId: string, newStatus: TaskStatus) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      updateTask({
        ...task,
        status: newStatus,
        completedAt: newStatus === 'completed' ? new Date().toISOString() : undefined
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <CheckSquare size={20} />
            <span>Task Manager</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Organize academic deadlines, coding challenges, fitness routines, and personal projects.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View switcher */}
          <div className="flex items-center p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
              }`}
            >
              <LayoutList size={13} />
              <span>List</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === 'kanban'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
              }`}
            >
              <Columns size={13} />
              <span>Kanban</span>
            </button>
          </div>

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg text-xs font-medium shadow-sm transition-all"
          >
            <Plus size={14} />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-zinc-400 block font-medium">Total Tasks</span>
            <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{totalTasks}</span>
          </div>
          <CheckSquare size={18} className="text-zinc-400" />
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-zinc-400 block font-medium">Completed</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{completedTasks}</span>
          </div>
          <CheckCircle2 size={18} className="text-emerald-500" />
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-zinc-400 block font-medium">Completion Rate</span>
            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{completionPercentage}%</span>
          </div>
          <div className="w-8 h-8 rounded-full border-2 border-blue-500 flex items-center justify-center text-[10px] font-bold text-blue-500">
            {completionPercentage}%
          </div>
        </div>

        <div className="p-3 bg-white dark:bg-[#202022] rounded-xl border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-zinc-400 block font-medium">Overdue</span>
            <span className={`text-lg font-bold ${overdueTasks > 0 ? 'text-rose-500' : 'text-zinc-400'}`}>{overdueTasks}</span>
          </div>
          <AlertTriangle size={18} className={overdueTasks > 0 ? 'text-rose-500' : 'text-zinc-400'} />
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white dark:bg-[#202022] p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-2.5 text-zinc-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg text-xs outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {/* Status */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg outline-none text-zinc-700 dark:text-zinc-300"
          >
            <option value="all">All Status</option>
            <option value="active">Active Only</option>
            <option value="completed">Completed Only</option>
            <option value="today">Due Today</option>
          </select>

          {/* Category */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg outline-none text-zinc-700 dark:text-zinc-300"
          >
            <option value="all">All Categories</option>
            <option value="college">College</option>
            <option value="coding">Coding</option>
            <option value="personal">Personal</option>
            <option value="fitness">Fitness</option>
            <option value="business">Business</option>
          </select>

          {/* Priority */}
          <select
            value={selectedPriority}
            onChange={e => setSelectedPriority(e.target.value)}
            className="px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 rounded-lg outline-none text-zinc-700 dark:text-zinc-300"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Main Task View */}
      {viewMode === 'list' ? (
        <TaskListView
          tasks={filteredTasks}
          onToggleTask={toggleTaskCompletion}
          onSelectTask={handleSelectTask}
        />
      ) : (
        <TaskKanbanView
          tasks={filteredTasks}
          onUpdateStatus={handleKanbanStatusUpdate}
          onSelectTask={handleSelectTask}
          onAddTaskInColumn={status => {
            setSelectedTask({
              id: '',
              title: '',
              status,
              priority: 'medium',
              category: 'college',
              dueDate: todayStr,
              subtasks: [],
              createdAt: ''
            });
            setIsModalOpen(true);
          }}
        />
      )}

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        onDelete={deleteTask}
        initialData={selectedTask}
      />
    </div>
  );
};
