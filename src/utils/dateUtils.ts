import { DayOfWeek } from '../types';

export const getGreeting = (): { greeting: string; period: string } => {
  const hour = new Date().getHours();
  if (hour < 12) return { greeting: 'Good morning', period: 'morning' };
  if (hour < 17) return { greeting: 'Good afternoon', period: 'afternoon' };
  return { greeting: 'Good evening', period: 'evening' };
};

export const getFormattedCurrentDate = (): string => {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date());
};

export const getTodayDateString = (): string => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getCurrentDayOfWeek = (): DayOfWeek | 'sun' => {
  const days: (DayOfWeek | 'sun')[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  return days[new Date().getDay()];
};

export const getCurrentTimeHHMM = (): string => {
  const d = new Date();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

export const isTimeInRange = (currentTime: string, startTime: string, endTime: string): boolean => {
  return currentTime >= startTime && currentTime <= endTime;
};

export const getDaysInYearProgress = (): { dayOfYear: number; totalDays: number; percentage: number; daysLeft: number } => {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const endOfYear = new Date(now.getFullYear() + 1, 0, 1);
  
  const diff = now.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay) + 1;
  const totalDays = Math.round((endOfYear.getTime() - startOfYear.getTime()) / oneDay);
  const daysLeft = Math.max(0, totalDays - dayOfYear);
  const percentage = Math.min(100, Math.round((dayOfYear / totalDays) * 100));

  return { dayOfYear, totalDays, percentage, daysLeft };
};

export const getCountdownDays = (targetDateStr: string): { days: number; text: string; isPast: boolean } => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(targetDateStr);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return { days: 0, text: 'Today', isPast: false };
  if (diffDays === 1) return { days: 1, text: 'Tomorrow', isPast: false };
  if (diffDays === -1) return { days: -1, text: 'Yesterday', isPast: true };
  if (diffDays < 0) return { days: Math.abs(diffDays), text: `${Math.abs(diffDays)}d ago`, isPast: true };
  return { days: diffDays, text: `in ${diffDays}d`, isPast: false };
};

export const getWeekDates = (baseDate: Date = new Date()): { date: string; dayName: string; dayNumber: number; isToday: boolean; dayOfWeek: DayOfWeek | 'sun' }[] => {
  const current = new Date(baseDate);
  const day = current.getDay(); // 0 is Sunday
  // Adjust to Monday as start of week
  const diff = current.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(current.setDate(diff));

  const week = [];
  const daysOfWeekMap: (DayOfWeek | 'sun')[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayStr = getTodayDateString();

  for (let i = 0; i < 7; i++) {
    const nextDate = new Date(monday);
    nextDate.setDate(monday.getDate() + i);
    const dateStr = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}-${String(nextDate.getDate()).padStart(2, '0')}`;
    
    week.push({
      date: dateStr,
      dayName: nextDate.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: nextDate.getDate(),
      isToday: dateStr === todayStr,
      dayOfWeek: daysOfWeekMap[nextDate.getDay()]
    });
  }
  return week;
};

export const calculateStreak = (completedDates: string[]): { currentStreak: number; bestStreak: number } => {
  if (!completedDates || completedDates.length === 0) {
    return { currentStreak: 0, bestStreak: 0 };
  }

  const sorted = Array.from(new Set(completedDates)).sort();
  const todayStr = getTodayDateString();
  
  // Calculate best streak
  let bestStreak = 0;
  let runningStreak = 0;
  let prevDate: Date | null = null;

  for (const dateStr of sorted) {
    const currentDate = new Date(dateStr);
    currentDate.setHours(0, 0, 0, 0);

    if (prevDate) {
      const diffDays = Math.round((currentDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        runningStreak++;
      } else {
        runningStreak = 1;
      }
    } else {
      runningStreak = 1;
    }

    if (runningStreak > bestStreak) {
      bestStreak = runningStreak;
    }
    prevDate = currentDate;
  }

  // Calculate current streak
  let currentStreak = 0;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  const hasToday = sorted.includes(todayStr);
  const hasYesterday = sorted.includes(yesterdayStr);

  if (!hasToday && !hasYesterday) {
    currentStreak = 0;
  } else {
    // Count backwards from today/yesterday
    let checkDate = hasToday ? new Date() : yesterday;
    while (true) {
      const checkStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      if (sorted.includes(checkStr)) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
  }

  return { currentStreak, bestStreak: Math.max(bestStreak, currentStreak) };
};

export const generateYearHeatmapData = (year: number, habitDatesSet: Set<string>): { date: string; count: number; level: number }[] => {
  const result: { date: string; count: number; level: number }[] = [];
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);
  
  const cur = new Date(startDate);
  while (cur <= endDate) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const d = String(cur.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${d}`;

    const isCompleted = habitDatesSet.has(dateStr);
    const count = isCompleted ? 1 : 0;
    result.push({
      date: dateStr,
      count,
      level: count > 0 ? 3 : 0
    });

    cur.setDate(cur.getDate() + 1);
  }

  return result;
};
