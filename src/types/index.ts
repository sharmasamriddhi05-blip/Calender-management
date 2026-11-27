export type Priority = 'low' | 'medium' | 'high';

export type TaskCategory = 'college' | 'personal' | 'coding' | 'fitness' | 'business';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: TaskCategory;
  status: TaskStatus;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  subtasks: Subtask[];
  createdAt: string;
  completedAt?: string;
}

export type DayOfWeek = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

export interface TimetableClass {
  id: string;
  subject: string;
  code: string;
  teacher: string;
  room: string;
  day: DayOfWeek;
  startTime: string; // HH:mm (24h)
  endTime: string;   // HH:mm (24h)
  color: string;     // Tailwind color name or hex
  notes?: string;
}

export type EventCategory = 'event' | 'assignment' | 'exam' | 'birthday' | 'deadline' | 'personal';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime?: string;
  endTime?: string;
  category: EventCategory;
  location?: string;
  description?: string;
  reminder?: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  icon?: string;
}

export type GoalCategory = 'career' | 'academics' | 'health' | 'finance' | 'personal' | 'travel';

export interface GoalMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  targetDate: string; // YYYY-MM-DD
  progress: number;   // 0-100 calculated from milestones or manual
  milestones: GoalMilestone[];
  coverColor: string;
  icon?: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  category: string;
  targetDaysPerWeek: number;
  completedDates: string[]; // ISO Date strings 'YYYY-MM-DD'
  createdAt: string;
}

export interface FocusSession {
  id: string;
  taskId?: string;
  taskTitle?: string;
  durationMinutes: number;
  completedAt: string;
  type: 'focus' | 'short_break' | 'long_break';
}

export interface UserProfile {
  name: string;
  avatar: string;
  college: string;
  major: string;
  semester: string;
  targetGpa: string;
  quote: string;
}

export type ActiveTab = 
  | 'dashboard'
  | 'tasks'
  | 'timetable'
  | 'calendar'
  | 'notes'
  | 'goals'
  | 'habits'
  | 'focus'
  | 'analytics'
  | 'settings';
