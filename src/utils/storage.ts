import { Task, TimetableClass, CalendarEvent, Note, Goal, Habit, FocusSession, UserProfile } from '../types';
import { initialUserProfile, initialTasks, initialTimetable, initialEvents, initialNotes, initialGoals, initialHabits } from './initialData';

const STORAGE_KEYS = {
  USER_PROFILE: 'lifeos_user_profile',
  TASKS: 'lifeos_tasks',
  TIMETABLE: 'lifeos_timetable',
  EVENTS: 'lifeos_events',
  NOTES: 'lifeos_notes',
  GOALS: 'lifeos_goals',
  HABITS: 'lifeos_habits',
  FOCUS_SESSIONS: 'lifeos_focus_sessions',
  THEME: 'lifeos_theme',
  QUICK_SCRATCHPAD: 'lifeos_scratchpad'
};

export const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item);
  } catch (err) {
    console.error(`Failed to load key "${key}" from localStorage:`, err);
    return defaultValue;
  }
};

export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed to save key "${key}" to localStorage:`, err);
  }
};

export interface ExportData {
  version: string;
  exportedAt: string;
  userProfile: UserProfile;
  tasks: Task[];
  timetable: TimetableClass[];
  events: CalendarEvent[];
  notes: Note[];
  goals: Goal[];
  habits: Habit[];
  focusSessions: FocusSession[];
}

export const exportAllData = (): void => {
  const data: ExportData = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    userProfile: loadFromStorage(STORAGE_KEYS.USER_PROFILE, initialUserProfile),
    tasks: loadFromStorage(STORAGE_KEYS.TASKS, initialTasks),
    timetable: loadFromStorage(STORAGE_KEYS.TIMETABLE, initialTimetable),
    events: loadFromStorage(STORAGE_KEYS.EVENTS, initialEvents),
    notes: loadFromStorage(STORAGE_KEYS.NOTES, initialNotes),
    goals: loadFromStorage(STORAGE_KEYS.GOALS, initialGoals),
    habits: loadFromStorage(STORAGE_KEYS.HABITS, initialHabits),
    focusSessions: loadFromStorage(STORAGE_KEYS.FOCUS_SESSIONS, [])
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lifeos-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importAllData = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString) as ExportData;
    if (!data.tasks || !data.timetable || !data.events || !data.notes) {
      throw new Error('Invalid LifeOS data structure');
    }

    if (data.userProfile) saveToStorage(STORAGE_KEYS.USER_PROFILE, data.userProfile);
    if (data.tasks) saveToStorage(STORAGE_KEYS.TASKS, data.tasks);
    if (data.timetable) saveToStorage(STORAGE_KEYS.TIMETABLE, data.timetable);
    if (data.events) saveToStorage(STORAGE_KEYS.EVENTS, data.events);
    if (data.notes) saveToStorage(STORAGE_KEYS.NOTES, data.notes);
    if (data.goals) saveToStorage(STORAGE_KEYS.GOALS, data.goals);
    if (data.habits) saveToStorage(STORAGE_KEYS.HABITS, data.habits);
    if (data.focusSessions) saveToStorage(STORAGE_KEYS.FOCUS_SESSIONS, data.focusSessions);

    return true;
  } catch (err) {
    console.error('Import failed:', err);
    return false;
  }
};

export const resetToDemoData = (): void => {
  saveToStorage(STORAGE_KEYS.USER_PROFILE, initialUserProfile);
  saveToStorage(STORAGE_KEYS.TASKS, initialTasks);
  saveToStorage(STORAGE_KEYS.TIMETABLE, initialTimetable);
  saveToStorage(STORAGE_KEYS.EVENTS, initialEvents);
  saveToStorage(STORAGE_KEYS.NOTES, initialNotes);
  saveToStorage(STORAGE_KEYS.GOALS, initialGoals);
  saveToStorage(STORAGE_KEYS.HABITS, initialHabits);
  saveToStorage(STORAGE_KEYS.FOCUS_SESSIONS, [
    { id: 'f-1', taskTitle: 'OS Lab Deadlock Code', durationMinutes: 50, completedAt: new Date().toISOString(), type: 'focus' },
    { id: 'f-2', taskTitle: 'Graph Algorithms Review', durationMinutes: 25, completedAt: new Date().toISOString(), type: 'focus' }
  ]);
};

export const clearAllData = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
};

export { STORAGE_KEYS };
