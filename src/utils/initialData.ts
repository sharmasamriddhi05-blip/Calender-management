import { UserProfile, Task, TimetableClass, CalendarEvent, Note, Goal, Habit } from '../types';
import { getTodayDateString } from './dateUtils';

// Helper to calculate past date string
const getPastDate = (daysAgo: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

// Helper for future date string
const getFutureDate = (daysAhead: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const initialUserProfile: UserProfile = {
  name: 'Yash',
  avatar: '👨‍💻',
  college: 'National Institute of Technology',
  major: 'Computer Science & Engineering',
  semester: 'Semester 5',
  targetGpa: '9.2 / 10.0',
  quote: 'Small daily improvements over time lead to stunning long-term results.'
};

const today = getTodayDateString();

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Complete Operating Systems Lab Assignment 4',
    description: 'Implement Banker\'s Algorithm for Deadlock Avoidance in C++ with test cases.',
    priority: 'high',
    category: 'college',
    status: 'in_progress',
    dueDate: today,
    dueTime: '17:00',
    subtasks: [
      { id: 'sub-1', title: 'Implement allocation and maximum matrices', completed: true },
      { id: 'sub-2', title: 'Write safe state verification logic', completed: true },
      { id: 'sub-3', title: 'Test with edge cases & format report', completed: false }
    ],
    createdAt: getPastDate(2)
  },
  {
    id: 'task-2',
    title: 'Review Graph Algorithms: Dijkstra & Floyd-Warshall',
    description: 'Solve 3 graph questions on LeetCode for upcoming technical rounds.',
    priority: 'high',
    category: 'coding',
    status: 'todo',
    dueDate: today,
    dueTime: '21:00',
    subtasks: [
      { id: 'sub-4', title: 'Solve Network Delay Time (LeetCode 743)', completed: false },
      { id: 'sub-5', title: 'Review Disjoint Set Union (DSU) template', completed: false }
    ],
    createdAt: getPastDate(1)
  },
  {
    id: 'task-3',
    title: 'Prepare presentation slides for Software Engineering',
    description: 'Create 10 slides on Agile Scrum vs Kanban with real-world case studies.',
    priority: 'medium',
    category: 'college',
    status: 'todo',
    dueDate: getFutureDate(2),
    dueTime: '14:00',
    subtasks: [
      { id: 'sub-6', title: 'Draft outline & introduction', completed: true },
      { id: 'sub-7', title: 'Add comparison diagrams', completed: false },
      { id: 'sub-8', title: 'Speaker notes & rehearsal', completed: false }
    ],
    createdAt: getPastDate(3)
  },
  {
    id: 'task-4',
    title: 'Leg Day & Cardio at Campus Gym',
    description: 'Squats 4x8, Romanian Deadlifts 3x10, and 15 mins treadmill incline sprint.',
    priority: 'medium',
    category: 'fitness',
    status: 'completed',
    dueDate: today,
    dueTime: '07:30',
    subtasks: [
      { id: 'sub-9', title: 'Dynamic warmup', completed: true },
      { id: 'sub-10', title: 'Main lift sets', completed: true },
      { id: 'sub-11', title: 'Post-workout stretch & whey protein', completed: true }
    ],
    createdAt: today,
    completedAt: today
  },
  {
    id: 'task-5',
    title: 'Deploy LifeOS v1.0 Production Release',
    description: 'Ensure smooth responsive layouts, verify local storage backup and test focus timer.',
    priority: 'high',
    category: 'coding',
    status: 'in_progress',
    dueDate: getFutureDate(1),
    dueTime: '23:59',
    subtasks: [
      { id: 'sub-12', title: 'Verify responsive sidebar & dark theme', completed: true },
      { id: 'sub-13', title: 'Test timetable free-period detection', completed: true },
      { id: 'sub-14', title: 'Export JSON data backup verification', completed: false }
    ],
    createdAt: getPastDate(4)
  },
  {
    id: 'task-6',
    title: 'Read 20 pages of Designing Data-Intensive Applications',
    description: 'Chapter 5: Replication strategies, leader-follower models, and consensus.',
    priority: 'low',
    category: 'personal',
    status: 'todo',
    dueDate: today,
    dueTime: '22:30',
    subtasks: [],
    createdAt: getPastDate(1)
  },
  {
    id: 'task-7',
    title: 'Submit Hackathon Registration & Team Profile',
    description: 'Fill Devpost form for Smart India Hackathon with team credentials.',
    priority: 'medium',
    category: 'business',
    status: 'completed',
    dueDate: getPastDate(1),
    subtasks: [],
    createdAt: getPastDate(5),
    completedAt: getPastDate(1)
  }
];

export const initialTimetable: TimetableClass[] = [
  // Monday
  {
    id: 'tt-1',
    subject: 'Data Structures & Algorithms',
    code: 'CS-301',
    teacher: 'Dr. Arvind Kumar',
    room: 'CS Block LH-2',
    day: 'mon',
    startTime: '09:00',
    endTime: '10:30',
    color: '#10B981', // emerald
    notes: 'Bring graph traversal algorithm notebook.'
  },
  {
    id: 'tt-2',
    subject: 'Computer Networks',
    code: 'CS-303',
    teacher: 'Dr. Rajesh Sharma',
    room: 'Lab-3 Systems',
    day: 'mon',
    startTime: '11:00',
    endTime: '12:30',
    color: '#8B5CF6', // violet
    notes: 'Packet tracer simulation on Subnetting.'
  },
  {
    id: 'tt-3',
    subject: 'Database Management Systems',
    code: 'CS-302',
    teacher: 'Prof. Meera Nair',
    room: 'CS LH-1',
    day: 'mon',
    startTime: '14:00',
    endTime: '15:30',
    color: '#0EA5E9', // sky blue
    notes: 'B+ Tree indexing and SQL query optimization.'
  },

  // Tuesday
  {
    id: 'tt-4',
    subject: 'Operating Systems',
    code: 'CS-304',
    teacher: 'Prof. Neha Gupta',
    room: 'CS Block LH-3',
    day: 'tue',
    startTime: '09:30',
    endTime: '11:00',
    color: '#F59E0B', // amber
    notes: 'Virtual memory and page replacement algorithms.'
  },
  {
    id: 'tt-5',
    subject: 'Machine Learning Foundations',
    code: 'CS-305',
    teacher: 'Dr. Sanjay Verma',
    room: 'Seminar Hall B',
    day: 'tue',
    startTime: '11:30',
    endTime: '13:00',
    color: '#EC4899', // pink
    notes: 'Gradient descent derivation and loss functions.'
  },
  {
    id: 'tt-6',
    subject: 'Cloud Computing & DevOps',
    code: 'CS-306',
    teacher: 'Er. Rohan Mehta',
    room: 'Cloud Center 4',
    day: 'tue',
    startTime: '14:30',
    endTime: '16:00',
    color: '#6366F1', // indigo
    notes: 'Docker containerization and Kubernetes pods.'
  },

  // Wednesday
  {
    id: 'tt-7',
    subject: 'Data Structures & Algorithms',
    code: 'CS-301',
    teacher: 'Dr. Arvind Kumar',
    room: 'CS Block LH-2',
    day: 'wed',
    startTime: '09:00',
    endTime: '10:30',
    color: '#10B981',
    notes: 'Dynamic programming memoization vs tabulation.'
  },
  {
    id: 'tt-8',
    subject: 'Operating Systems Lab',
    code: 'CS-304L',
    teacher: 'Prof. Neha Gupta & TAs',
    room: 'Lab-1 Unix Shell',
    day: 'wed',
    startTime: '13:30',
    endTime: '16:30',
    color: '#F43F5E', // rose
    notes: '3-hour lab session: implement multithreaded matrix multiplication.'
  },

  // Thursday
  {
    id: 'tt-9',
    subject: 'Database Management Systems',
    code: 'CS-302',
    teacher: 'Prof. Meera Nair',
    room: 'CS LH-1',
    day: 'thu',
    startTime: '10:00',
    endTime: '11:30',
    color: '#0EA5E9',
    notes: 'ACID properties and concurrency locking protocols.'
  },
  {
    id: 'tt-10',
    subject: 'Computer Networks',
    code: 'CS-303',
    teacher: 'Dr. Rajesh Sharma',
    room: 'CS Block LH-2',
    day: 'thu',
    startTime: '11:45',
    endTime: '13:15',
    color: '#8B5CF6',
    notes: 'TCP 3-way handshake and congestion control window.'
  },
  {
    id: 'tt-11',
    subject: 'Professional Ethics & Soft Skills',
    code: 'HS-301',
    teacher: 'Dr. Priya Patel',
    room: 'Auditorium 2',
    day: 'thu',
    startTime: '14:30',
    endTime: '16:00',
    color: '#14B8A6', // teal
    notes: 'Group discussion on engineering ethics and intellectual property.'
  },

  // Friday
  {
    id: 'tt-12',
    subject: 'Machine Learning Foundations',
    code: 'CS-305',
    teacher: 'Dr. Sanjay Verma',
    room: 'Seminar Hall B',
    day: 'fri',
    startTime: '09:00',
    endTime: '10:30',
    color: '#EC4899',
    notes: 'Decision trees and Random Forests ensemble.'
  },
  {
    id: 'tt-13',
    subject: 'DBMS Lab & Query Tuning',
    code: 'CS-302L',
    teacher: 'Prof. Meera Nair',
    room: 'Database Lab 5',
    day: 'fri',
    startTime: '11:00',
    endTime: '13:00',
    color: '#0EA5E9',
    notes: 'PostgreSQL schema design and index evaluation.'
  },
  {
    id: 'tt-14',
    subject: 'Weekly Coding Club & Hackathon Workshop',
    code: 'CLUB-01',
    teacher: 'Student Chapter Leads',
    room: 'Innovation Lab',
    day: 'fri',
    startTime: '15:00',
    endTime: '17:00',
    color: '#F59E0B',
    notes: 'Open source contribution sprint.'
  },

  // Saturday
  {
    id: 'tt-15',
    subject: 'Project Seminar & Mentorship',
    code: 'CS-399',
    teacher: 'Dept. Faculty Panel',
    room: 'Board Room CS',
    day: 'sat',
    startTime: '10:00',
    endTime: '12:30',
    color: '#6366F1',
    notes: 'Monthly milestone review with mentor Dr. Arvind.'
  }
];

export const initialEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Operating Systems Mid-Term Examination',
    date: getFutureDate(3),
    startTime: '10:00',
    endTime: '12:00',
    category: 'exam',
    location: 'Exam Hall 4',
    description: 'Covers Chapters 1-6: Process scheduling, synchronization, and memory management.',
    reminder: true
  },
  {
    id: 'evt-2',
    title: 'Hackathon Project Demo & Submission',
    date: getFutureDate(6),
    startTime: '18:00',
    endTime: '20:00',
    category: 'deadline',
    location: 'Auditorium Main',
    description: 'Final prototype pitch in front of jury and tech sponsors.',
    reminder: true
  },
  {
    id: 'evt-3',
    title: 'Google Developer Student Club Meetup',
    date: getFutureDate(2),
    startTime: '16:00',
    endTime: '18:00',
    category: 'event',
    location: 'Campus Tech Arena',
    description: 'Speaker session on Generative AI and production LLM agents.',
    reminder: false
  },
  {
    id: 'evt-4',
    title: 'Aryan\'s 21st Birthday Celebration',
    date: getFutureDate(8),
    startTime: '19:30',
    endTime: '22:30',
    category: 'birthday',
    location: 'Cafe Bistro Downtown',
    description: 'Dinner and surprise cake with hostel squad.',
    reminder: true
  },
  {
    id: 'evt-5',
    title: 'Computer Networks Lab Assignment Due',
    date: getFutureDate(1),
    startTime: '23:59',
    category: 'assignment',
    location: 'College Portal',
    description: 'Submit Wireshark packet capture trace and analysis document.',
    reminder: true
  },
  {
    id: 'evt-6',
    title: 'Half Marathon Registration Deadline',
    date: getFutureDate(12),
    category: 'personal',
    location: 'Online',
    description: 'Register for City Run 10km category.',
    reminder: false
  }
];

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    title: 'DSA Master Cheat Sheet & Time Complexities',
    category: 'Coding',
    tags: ['dsa', 'algorithms', 'interviews'],
    isPinned: true,
    content: `# Data Structures & Algorithms Quick Reference

## Core Big-O Summary
- **Binary Search**: \\(O(\\log N)\\)
- **Merge / Quick Sort**: \\(O(N \\log N)\\) average
- **Graph BFS / DFS**: \\(O(V + E)\\)
- **Dijkstra with Min-Heap**: \\(O((V + E) \\log V)\\)

## Crucial Patterns
1. **Two Pointers**: Used for sorted arrays, palindrome checking, water container problems.
2. **Sliding Window**: Subarray with target sum, longest substring without repeats.
3. **Monotonic Stack**: Next greater element, largest rectangle in histogram.
4. **Topological Sort**: Course schedule, build order dependencies.

> 💡 **Tip**: When dealing with graph cycles in directed graphs, use 3-state coloring: 0 (unvisited), 1 (visiting), 2 (visited).`,
    createdAt: getPastDate(10),
    updatedAt: getPastDate(1),
    icon: '⚡'
  },
  {
    id: 'note-2',
    title: 'Operating Systems: Critical Section & Mutex',
    category: 'Academics',
    tags: ['os', 'college', 'exam'],
    isPinned: true,
    content: `# Operating Systems: Process Synchronization

## Requirements of Critical Section Solution:
1. **Mutual Exclusion**: If process \\(P_i\\) is executing in its critical section, no other process can execute in theirs.
2. **Progress**: If no process is executing and some want to enter, selection cannot be postponed indefinitely.
3. **Bounded Waiting**: There must be a bound on the number of times others enter after a request is made.

## Classical Synchronization Problems:
- Bounded-Buffer (Producer-Consumer) Problem
- Readers-Writers Problem (Fairness vs Starvation)
- Dining-Philosophers Problem (Circular wait prevention)

### Semaphore vs Mutex
- **Mutex**: Locking mechanism with ownership (only owner can unlock).
- **Binary Semaphore**: Signaling mechanism, no ownership requirement.`,
    createdAt: getPastDate(8),
    updatedAt: getPastDate(2),
    icon: '💻'
  },
  {
    id: 'note-3',
    title: 'Startup & SaaS Project Ideas 2026',
    category: 'Business',
    tags: ['startup', 'sideproject', 'ideas'],
    isPinned: false,
    content: `# SaaS Product Exploration

1. **LifeOS**: Student and high-performer personal workspace combining college timetable, calendar, habit heatmap, and Pomodoro focus tracking.
2. **CodeReview AI**: GitHub action that flags memory leaks, cyclomatic complexity spikes, and unhandled promise rejections before merging.
3. **Campus Exchange**: Micro-marketplace for verified university students to buy/sell engineering textbooks, lab gear, and dorm essentials.`,
    createdAt: getPastDate(14),
    updatedAt: getPastDate(4),
    icon: '🚀'
  },
  {
    id: 'note-4',
    title: 'Weekly Review & Systems Thinking',
    category: 'Personal',
    tags: ['reflection', 'mindset', 'habits'],
    isPinned: false,
    content: `# Weekly Productivity Reflection

- **What went well**: Hit 5 days at gym, maintained 12-day LeetCode streak, completed OS lab ahead of deadline.
- **Where friction occurred**: Lost 45 minutes on phone before bed on Tuesday. Solution: Phone goes on study desk at 23:00.
- **Key Focus for Next Week**: Ace OS Mid-Term Exam, submit Hackathon project demo, finalize SDE internship resume.`,
    createdAt: getPastDate(6),
    updatedAt: getPastDate(3),
    icon: '🎯'
  }
];

export const initialGoals: Goal[] = [
  {
    id: 'goal-1',
    title: 'Achieve 9.0+ SGPA in 5th Semester',
    description: 'Score straight A/A+ grades in OS, DBMS, ML, and Network engineering theory & labs.',
    category: 'academics',
    targetDate: getFutureDate(60),
    progress: 75,
    coverColor: 'from-emerald-500/20 to-teal-500/20',
    icon: '🎓',
    milestones: [
      { id: 'm-1', title: 'Submit all 6 Lab records on time with zero penalties', completed: true },
      { id: 'm-2', title: 'Score >= 85% in Mid-Term examinations', completed: true },
      { id: 'm-3', title: 'Finish DBMS Term Project with working demo', completed: true },
      { id: 'm-4', title: 'Complete End-Semester comprehensive revision', completed: false }
    ]
  },
  {
    id: 'goal-2',
    title: 'Crack Tier-1 Product Company SDE Internship',
    description: 'Prepare thoroughly for top tech off-campus and on-campus summer internship drives.',
    category: 'career',
    targetDate: getFutureDate(90),
    progress: 60,
    coverColor: 'from-blue-500/20 to-indigo-500/20',
    icon: '💼',
    milestones: [
      { id: 'm-5', title: 'Solve 250+ LeetCode Medium/Hard algorithmic problems', completed: true },
      { id: 'm-6', title: 'Build 2 standout full-stack projects with live deployments', completed: true },
      { id: 'm-7', title: 'Master System Design basics (Caching, Sharding, Load Balancers)', completed: true },
      { id: 'm-8', title: 'Do 5 mock interviews on Pramp or with senior alumni', completed: false },
      { id: 'm-9', title: 'Apply to 30 targeted companies with tailored referrals', completed: false }
    ]
  },
  {
    id: 'goal-3',
    title: 'Physical Peak: Bench 75kg & Run 10km Under 55m',
    description: 'Improve strength benchmarks and endurance stamina while maintaining a lean body composition.',
    category: 'health',
    targetDate: getFutureDate(120),
    progress: 50,
    coverColor: 'from-rose-500/20 to-orange-500/20',
    icon: '💪',
    milestones: [
      { id: 'm-10', title: 'Consistent 5 days/week resistance training for 8 straight weeks', completed: true },
      { id: 'm-11', title: 'Hit 70kg Bench Press 3x5', completed: true },
      { id: 'm-12', title: 'Complete 7km endurance outdoor run without stopping', completed: false },
      { id: 'm-13', title: 'Hit target 10km under 55 minutes', completed: false }
    ]
  },
  {
    id: 'goal-4',
    title: 'Build ₹50,000 Emergency & Investment Portfolio',
    description: 'Earn from freelance developer gigs, stipends, and build disciplined mutual fund SIPs.',
    category: 'finance',
    targetDate: getFutureDate(150),
    progress: 40,
    coverColor: 'from-amber-500/20 to-yellow-500/20',
    icon: '💰',
    milestones: [
      { id: 'm-14', title: 'Open Zerodha/Groww Demat account & KYC', completed: true },
      { id: 'm-15', title: 'Save first ₹20,000 in liquid fund emergency stash', completed: true },
      { id: 'm-16', title: 'Earn ₹15,000 freelance landing page contract', completed: false },
      { id: 'm-17', title: 'Reach full target ₹50,000 portfolio balance', completed: false }
    ]
  },
  {
    id: 'goal-5',
    title: 'Solo Backpacking Trip to Himachal / Ladakh',
    description: 'Experience Himalayan mountain passes, high-altitude lakes, and peaceful monastery stays.',
    category: 'travel',
    targetDate: getFutureDate(180),
    progress: 25,
    coverColor: 'from-purple-500/20 to-sky-500/20',
    icon: '🏔️',
    milestones: [
      { id: 'm-18', title: 'Research route: Manali -> Spiti -> Kaza', completed: true },
      { id: 'm-19', title: 'Save ₹25,000 travel budget separate from investments', completed: false },
      { id: 'm-20', title: 'Buy high-altitude trekking boots and 50L backpack', completed: false }
    ]
  }
];

// Generate past habit check-in dates for realistic streaks
const generatePastCheckins = (daysBack: number, probability: number): string[] => {
  const dates: string[] = [];
  for (let i = 0; i <= daysBack; i++) {
    if (Math.random() < probability) {
      dates.push(getPastDate(i));
    }
  }
  return dates;
};

// Add guaranteed today and recent days for streaks
const makeActiveStreak = (length: number, extraDaysBack = 30): string[] => {
  const dates = new Set<string>();
  // Guaranteed streak ending today
  for (let i = 0; i < length; i++) {
    dates.add(getPastDate(i));
  }
  // Scattered older days
  for (let i = length + 1; i < extraDaysBack; i++) {
    if (Math.random() > 0.3) {
      dates.add(getPastDate(i));
    }
  }
  return Array.from(dates);
};

export const initialHabits: Habit[] = [
  {
    id: 'h-1',
    name: 'Daily LeetCode Problem',
    icon: '💻',
    category: 'Coding',
    targetDaysPerWeek: 7,
    completedDates: makeActiveStreak(12, 45),
    createdAt: getPastDate(60)
  },
  {
    id: 'h-2',
    name: 'Morning Gym & Strength Training',
    icon: '🏋️',
    category: 'Fitness',
    targetDaysPerWeek: 5,
    completedDates: makeActiveStreak(5, 40),
    createdAt: getPastDate(50)
  },
  {
    id: 'h-3',
    name: 'Read 20 Pages Non-Fiction',
    icon: '📚',
    category: 'Learning',
    targetDaysPerWeek: 6,
    completedDates: makeActiveStreak(8, 35),
    createdAt: getPastDate(40)
  },
  {
    id: 'h-4',
    name: 'Sleep by Midnight (12:00 AM)',
    icon: '😴',
    category: 'Health',
    targetDaysPerWeek: 7,
    completedDates: makeActiveStreak(3, 30),
    createdAt: getPastDate(30)
  },
  {
    id: 'h-5',
    name: 'Drink 3 Liters Water',
    icon: '💧',
    category: 'Health',
    targetDaysPerWeek: 7,
    completedDates: makeActiveStreak(14, 45),
    createdAt: getPastDate(45)
  },
  {
    id: 'h-6',
    name: 'Nightly Journal & Day Review',
    icon: '✍️',
    category: 'Mindset',
    targetDaysPerWeek: 6,
    completedDates: makeActiveStreak(4, 25),
    createdAt: getPastDate(30)
  }
];
