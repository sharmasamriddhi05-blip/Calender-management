import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  ActiveTab,
  UserProfile,
  Task,
  TimetableClass,
  CalendarEvent,
  Note,
  Goal,
  Habit,
  FocusSession
} from '../types';
import {
  loadFromStorage,
  saveToStorage,
  STORAGE_KEYS,
  resetToDemoData,
  clearAllData
} from '../utils/storage';
import {
  initialUserProfile,
  initialTasks,
  initialTimetable,
  initialEvents,
  initialNotes,
  initialGoals,
  initialHabits
} from '../utils/initialData';
import { getTodayDateString } from '../utils/dateUtils';
import { soundManager } from '../utils/sound';

interface QuickAddModalState {
  isOpen: boolean;
  type: 'task' | 'note' | 'event' | 'goal' | 'class' | 'habit';
}

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  
  // Tasks
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;

  // Timetable
  timetable: TimetableClass[];
  addClass: (classItem: Omit<TimetableClass, 'id'>) => void;
  updateClass: (classItem: TimetableClass) => void;
  deleteClass: (id: string) => void;

  // Calendar
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (event: CalendarEvent) => void;
  deleteEvent: (id: string) => void;
  syncTimetableWithCalendar: boolean;
  setSyncTimetableWithCalendar: (sync: boolean) => void;

  // Notes
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;

  // Goals
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (goal: Goal) => void;
  deleteGoal: (id: string) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;

  // Habits
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => void;
  updateHabit: (habit: Habit) => void;
  deleteHabit: (id: string) => void;
  toggleHabitDate: (habitId: string, dateStr: string) => void;

  // Focus
  focusSessions: FocusSession[];
  addFocusSession: (session: Omit<FocusSession, 'id' | 'completedAt'>) => void;

  // Scratchpad
  quickScratchpad: string;
  setQuickScratchpad: (text: string) => void;

  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Modals & UI
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  quickAddModalState: QuickAddModalState;
  openQuickAddModal: (type?: QuickAddModalState['type']) => void;
  closeQuickAddModal: () => void;

  // Global Actions
  triggerConfetti: () => void;
  handleResetDemoData: () => void;
  handleClearAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark mode class to html document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(STORAGE_KEYS.THEME, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(STORAGE_KEYS.THEME, 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Entities state
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    loadFromStorage(STORAGE_KEYS.USER_PROFILE, initialUserProfile)
  );

  const [tasks, setTasks] = useState<Task[]>(() =>
    loadFromStorage(STORAGE_KEYS.TASKS, initialTasks)
  );

  const [timetable, setTimetable] = useState<TimetableClass[]>(() =>
    loadFromStorage(STORAGE_KEYS.TIMETABLE, initialTimetable)
  );

  const [events, setEvents] = useState<CalendarEvent[]>(() =>
    loadFromStorage(STORAGE_KEYS.EVENTS, initialEvents)
  );

  const [notes, setNotes] = useState<Note[]>(() =>
    loadFromStorage(STORAGE_KEYS.NOTES, initialNotes)
  );

  const [goals, setGoals] = useState<Goal[]>(() =>
    loadFromStorage(STORAGE_KEYS.GOALS, initialGoals)
  );

  const [habits, setHabits] = useState<Habit[]>(() =>
    loadFromStorage(STORAGE_KEYS.HABITS, initialHabits)
  );

  const [focusSessions, setFocusSessions] = useState<FocusSession[]>(() =>
    loadFromStorage(STORAGE_KEYS.FOCUS_SESSIONS, [
      { id: 'f-1', taskTitle: 'OS Lab Deadlock Code', durationMinutes: 50, completedAt: new Date().toISOString(), type: 'focus' },
      { id: 'f-2', taskTitle: 'Graph Algorithms Review', durationMinutes: 25, completedAt: new Date().toISOString(), type: 'focus' }
    ])
  );

  const [quickScratchpad, setQuickScratchpadState] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.QUICK_SCRATCHPAD, '💡 Meeting notes with professor:\n- Finalize ML dataset by Friday.\n- Review Chapter 5 before the lab quiz.')
  );

  const [syncTimetableWithCalendar, setSyncTimetableWithCalendar] = useState<boolean>(true);

  // Modals
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [quickAddModalState, setQuickAddModalState] = useState<QuickAddModalState>({
    isOpen: false,
    type: 'task'
  });

  const openQuickAddModal = (type: QuickAddModalState['type'] = 'task') => {
    setQuickAddModalState({ isOpen: true, type });
  };

  const closeQuickAddModal = () => {
    setQuickAddModalState(prev => ({ ...prev, isOpen: false }));
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  };

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Persistence helpers
  const updateUserProfile = (updated: Partial<UserProfile>) => {
    setUserProfile(prev => {
      const next = { ...prev, ...updated };
      saveToStorage(STORAGE_KEYS.USER_PROFILE, next);
      return next;
    });
  };

  const setQuickScratchpad = (text: string) => {
    setQuickScratchpadState(text);
    saveToStorage(STORAGE_KEYS.QUICK_SCRATCHPAD, text);
  };

  // Task actions
  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => {
      const next = [newTask, ...prev];
      saveToStorage(STORAGE_KEYS.TASKS, next);
      return next;
    });
  };

  const updateTask = (updated: Task) => {
    setTasks(prev => {
      const next = prev.map(t => (t.id === updated.id ? updated : t));
      saveToStorage(STORAGE_KEYS.TASKS, next);
      return next;
    });
  };

  const deleteTask = (id: string) => {
    setTasks(prev => {
      const next = prev.filter(t => t.id !== id);
      saveToStorage(STORAGE_KEYS.TASKS, next);
      return next;
    });
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(prev => {
      const next = prev.map(t => {
        if (t.id === id) {
          const isDone = t.status === 'completed';
          const newStatus = isDone ? 'todo' : 'completed';
          if (!isDone) {
            soundManager.playTaskComplete();
            triggerConfetti();
          }
          return {
            ...t,
            status: newStatus as Task['status'],
            completedAt: !isDone ? new Date().toISOString() : undefined,
            subtasks: t.subtasks.map(s => ({ ...s, completed: !isDone }))
          };
        }
        return t;
      });
      saveToStorage(STORAGE_KEYS.TASKS, next);
      return next;
    });
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks(prev => {
      const next = prev.map(t => {
        if (t.id === taskId) {
          const updatedSubtasks = t.subtasks.map(s =>
            s.id === subtaskId ? { ...s, completed: !s.completed } : s
          );
          const allCompleted = updatedSubtasks.length > 0 && updatedSubtasks.every(s => s.completed);
          return {
            ...t,
            subtasks: updatedSubtasks,
            status: allCompleted ? 'completed' : t.status
          };
        }
        return t;
      });
      saveToStorage(STORAGE_KEYS.TASKS, next);
      return next;
    });
  };

  // Timetable actions
  const addClass = (classData: Omit<TimetableClass, 'id'>) => {
    const newClass: TimetableClass = {
      ...classData,
      id: `tt-${Date.now()}`
    };
    setTimetable(prev => {
      const next = [...prev, newClass];
      saveToStorage(STORAGE_KEYS.TIMETABLE, next);
      return next;
    });
  };

  const updateClass = (updated: TimetableClass) => {
    setTimetable(prev => {
      const next = prev.map(c => (c.id === updated.id ? updated : c));
      saveToStorage(STORAGE_KEYS.TIMETABLE, next);
      return next;
    });
  };

  const deleteClass = (id: string) => {
    setTimetable(prev => {
      const next = prev.filter(c => c.id !== id);
      saveToStorage(STORAGE_KEYS.TIMETABLE, next);
      return next;
    });
  };

  // Calendar actions
  const addEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: `evt-${Date.now()}`
    };
    setEvents(prev => {
      const next = [...prev, newEvent];
      saveToStorage(STORAGE_KEYS.EVENTS, next);
      return next;
    });
  };

  const updateEvent = (updated: CalendarEvent) => {
    setEvents(prev => {
      const next = prev.map(e => (e.id === updated.id ? updated : e));
      saveToStorage(STORAGE_KEYS.EVENTS, next);
      return next;
    });
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => {
      const next = prev.filter(e => e.id !== id);
      saveToStorage(STORAGE_KEYS.EVENTS, next);
      return next;
    });
  };

  // Notes actions
  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const id = `note-${Date.now()}`;
    const now = new Date().toISOString();
    const newNote: Note = {
      ...noteData,
      id,
      createdAt: now,
      updatedAt: now
    };
    setNotes(prev => {
      const next = [newNote, ...prev];
      saveToStorage(STORAGE_KEYS.NOTES, next);
      return next;
    });
    return id;
  };

  const updateNote = (updated: Note) => {
    const withTimestamp = { ...updated, updatedAt: new Date().toISOString() };
    setNotes(prev => {
      const next = prev.map(n => (n.id === updated.id ? withTimestamp : n));
      saveToStorage(STORAGE_KEYS.NOTES, next);
      return next;
    });
  };

  const deleteNote = (id: string) => {
    setNotes(prev => {
      const next = prev.filter(n => n.id !== id);
      saveToStorage(STORAGE_KEYS.NOTES, next);
      return next;
    });
  };

  const togglePinNote = (id: string) => {
    setNotes(prev => {
      const next = prev.map(n => (n.id === id ? { ...n, isPinned: !n.isPinned } : n));
      saveToStorage(STORAGE_KEYS.NOTES, next);
      return next;
    });
  };

  // Goals actions
  const addGoal = (goalData: Omit<Goal, 'id'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`
    };
    setGoals(prev => {
      const next = [...prev, newGoal];
      saveToStorage(STORAGE_KEYS.GOALS, next);
      return next;
    });
  };

  const updateGoal = (updated: Goal) => {
    setGoals(prev => {
      const next = prev.map(g => (g.id === updated.id ? updated : g));
      saveToStorage(STORAGE_KEYS.GOALS, next);
      return next;
    });
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => {
      const next = prev.filter(g => g.id !== id);
      saveToStorage(STORAGE_KEYS.GOALS, next);
      return next;
    });
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals(prev => {
      const next = prev.map(g => {
        if (g.id === goalId) {
          const updatedMilestones = g.milestones.map(m =>
            m.id === milestoneId ? { ...m, completed: !m.completed } : m
          );
          const completedCount = updatedMilestones.filter(m => m.completed).length;
          const totalCount = updatedMilestones.length;
          const newProgress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : g.progress;
          
          if (newProgress === 100 && g.progress < 100) {
            triggerConfetti();
          }

          return {
            ...g,
            milestones: updatedMilestones,
            progress: newProgress
          };
        }
        return g;
      });
      saveToStorage(STORAGE_KEYS.GOALS, next);
      return next;
    });
  };

  // Habits actions
  const addHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: `h-${Date.now()}`,
      completedDates: [],
      createdAt: getTodayDateString()
    };
    setHabits(prev => {
      const next = [...prev, newHabit];
      saveToStorage(STORAGE_KEYS.HABITS, next);
      return next;
    });
  };

  const updateHabit = (updated: Habit) => {
    setHabits(prev => {
      const next = prev.map(h => (h.id === updated.id ? updated : h));
      saveToStorage(STORAGE_KEYS.HABITS, next);
      return next;
    });
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => {
      const next = prev.filter(h => h.id !== id);
      saveToStorage(STORAGE_KEYS.HABITS, next);
      return next;
    });
  };

  const toggleHabitDate = (habitId: string, dateStr: string) => {
    setHabits(prev => {
      const next = prev.map(h => {
        if (h.id === habitId) {
          const exists = h.completedDates.includes(dateStr);
          const nextDates = exists
            ? h.completedDates.filter(d => d !== dateStr)
            : [...h.completedDates, dateStr];
          
          if (!exists && dateStr === getTodayDateString()) {
            soundManager.playTaskComplete();
          }

          return { ...h, completedDates: nextDates };
        }
        return h;
      });
      saveToStorage(STORAGE_KEYS.HABITS, next);
      return next;
    });
  };

  // Focus actions
  const addFocusSession = (sessionData: Omit<FocusSession, 'id' | 'completedAt'>) => {
    const newSession: FocusSession = {
      ...sessionData,
      id: `f-${Date.now()}`,
      completedAt: new Date().toISOString()
    };
    setFocusSessions(prev => {
      const next = [newSession, ...prev];
      saveToStorage(STORAGE_KEYS.FOCUS_SESSIONS, next);
      return next;
    });
  };

  // Global resets
  const handleResetDemoData = () => {
    resetToDemoData();
    setUserProfile(initialUserProfile);
    setTasks(initialTasks);
    setTimetable(initialTimetable);
    setEvents(initialEvents);
    setNotes(initialNotes);
    setGoals(initialGoals);
    setHabits(initialHabits);
  };

  const handleClearAllData = () => {
    clearAllData();
    setTasks([]);
    setTimetable([]);
    setEvents([]);
    setNotes([]);
    setGoals([]);
    setHabits([]);
    setFocusSessions([]);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        userProfile,
        updateUserProfile,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
        toggleSubtask,
        timetable,
        addClass,
        updateClass,
        deleteClass,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        syncTimetableWithCalendar,
        setSyncTimetableWithCalendar,
        notes,
        addNote,
        updateNote,
        deleteNote,
        togglePinNote,
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        toggleMilestone,
        habits,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabitDate,
        focusSessions,
        addFocusSession,
        quickScratchpad,
        setQuickScratchpad,
        isDarkMode,
        toggleDarkMode,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        quickAddModalState,
        openQuickAddModal,
        closeQuickAddModal,
        triggerConfetti,
        handleResetDemoData,
        handleClearAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
