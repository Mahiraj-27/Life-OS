/**
 * @file store/mockData.js
 * Realistic seed data.  Every service pulls from here initially.
 * When the Spring Boot backend is ready, services swap these for real API calls.
 */

import { nanoid } from '../utils/nanoid';

// ─── TASKS ───────────────────────────────────────────────────────
export const INITIAL_TASKS = [
  { id: 't1', title: 'Solve 5 LeetCode problems',        priority: 'high', status: 'Todo',        tag: 'DSA',    dueDate: new Date().toISOString().slice(0,10), done: false, description: 'Arrays, sliding-window, two pointers.',    createdAt: '2026-06-01T08:00:00Z', updatedAt: '2026-06-01T08:00:00Z' },
  { id: 't2', title: 'Update Resume — Projects section', priority: 'high', status: 'Todo',        tag: 'Career', dueDate: new Date().toISOString().slice(0,10), done: false, description: 'Add Spring Boot microservice project.',     createdAt: '2026-06-02T08:00:00Z', updatedAt: '2026-06-02T08:00:00Z' },
  { id: 't3', title: 'Spring Boot microservice notes',   priority: 'med',  status: 'Todo',        tag: 'Dev',    dueDate: '2026-06-08', done: false, description: 'Cover Eureka, Feign, API Gateway.',              createdAt: '2026-06-03T08:00:00Z', updatedAt: '2026-06-03T08:00:00Z' },
  { id: 't4', title: 'System Design revision',           priority: 'med',  status: 'In Progress', tag: 'Study',  dueDate: '2026-06-09', done: false, description: 'CAP theorem, consistent hashing, sharding.',     createdAt: '2026-06-02T10:00:00Z', updatedAt: '2026-06-05T09:00:00Z' },
  { id: 't5', title: 'Portfolio website update',         priority: 'low',  status: 'In Progress', tag: 'Dev',    dueDate: '2026-06-13', done: false, description: 'Add case studies and dark mode.',                createdAt: '2026-06-01T11:00:00Z', updatedAt: '2026-06-04T11:00:00Z' },
  { id: 't6', title: 'Read System Design chapter 4',     priority: 'low',  status: 'Done',        tag: 'Study',  dueDate: '2026-06-02', done: true,  description: 'Completed. Notes saved.',                        createdAt: '2026-05-30T08:00:00Z', updatedAt: '2026-06-02T16:00:00Z' },
  { id: 't7', title: 'Complete Java arrays module',      priority: 'high', status: 'Done',        tag: 'DSA',    dueDate: '2026-06-02', done: true,  description: 'Reviewed prefix sums and sliding window.',       createdAt: '2026-05-31T08:00:00Z', updatedAt: '2026-06-02T18:00:00Z' },
  { id: 't8', title: 'Mock Interview practice',          priority: 'high', status: 'Todo',        tag: 'Career', dueDate: '2026-06-13', done: false, description: '2 mock HR + 1 technical round.',                  createdAt: '2026-06-03T08:00:00Z', updatedAt: '2026-06-03T08:00:00Z' },
];

// ─── NOTES ───────────────────────────────────────────────────────
export const INITIAL_NOTES = [
  { id: 'n1', title: 'Spring Boot Architecture',  content: 'Notes on microservices, REST APIs, dependency injection patterns. Covers @SpringBootApplication, auto-configuration, component scanning, and embedded Tomcat lifecycle.',  tag: 'Dev',    colorKey: 'accent',        createdAt: '2026-06-07T06:00:00Z', updatedAt: '2026-06-07T06:00:00Z' },
  { id: 'n2', title: 'DSA — Graphs & Trees',      content: 'BFS, DFS, Dijkstra\'s algorithm. Key patterns: sliding window, two pointers, fast-slow pointer. Time complexities: BFS O(V+E), DFS O(V+E).',                              tag: 'Study',  colorKey: 'accentBlue',    createdAt: '2026-06-06T10:00:00Z', updatedAt: '2026-06-06T10:00:00Z' },
  { id: 'n3', title: 'Resume Bullet Points',      content: 'Built scalable REST APIs serving 10k+ users. Reduced latency by 40% via caching. Designed normalized PostgreSQL schema. Led 3-member sprint team.',                          tag: 'Career', colorKey: 'accentEmerald', createdAt: '2026-06-05T14:00:00Z', updatedAt: '2026-06-06T09:00:00Z' },
  { id: 'n4', title: 'Interview Questions',        content: 'Top 50 Java questions. SOLID principles. Design patterns — Singleton, Factory, Observer. JVM memory model, GC types. Spring Bean lifecycle.',                              tag: 'Career', colorKey: 'accentPink',    createdAt: '2026-06-04T08:00:00Z', updatedAt: '2026-06-05T08:00:00Z' },
];

// ─── HABITS ──────────────────────────────────────────────────────
export const INITIAL_HABITS = [
  { id: 'h1', name: 'Code Daily',      colorKey: 'accent',        currentStreak: 14, bestStreak: 21, completedToday: true,  completionPct: 100, history: generateHistory(14) },
  { id: 'h2', name: 'Read Books',      colorKey: 'accentBlue',    currentStreak: 7,  bestStreak: 30, completedToday: true,  completionPct: 100, history: generateHistory(7)  },
  { id: 'h3', name: 'Walk 5K',         colorKey: 'accentEmerald', currentStreak: 5,  bestStreak: 10, completedToday: false, completionPct: 80,  history: generateHistory(5)  },
  { id: 'h4', name: 'Meditate',        colorKey: 'accentPink',    currentStreak: 3,  bestStreak: 7,  completedToday: true,  completionPct: 100, history: generateHistory(3)  },
  { id: 'h5', name: 'No Social Media', colorKey: null, fixedColor: '#f59e0b', currentStreak: 2, bestStreak: 5, completedToday: false, completionPct: 60, history: generateHistory(2) },
];

function generateHistory(streak) {
  const today = new Date();
  return Array.from({ length: 35 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (34 - i));
    const isRecent = i >= 35 - streak;
    const rand = ((i * 7 + 13) % 10) / 10;
    return (isRecent || rand > 0.5) ? d.toISOString().slice(0, 10) : null;
  }).filter(Boolean);
}

// ─── SUBJECTS ────────────────────────────────────────────────────
export const INITIAL_SUBJECTS = [
  { id: 's1', name: 'Data Structures & Algorithms', hoursLogged: 42, targetHours: 60, colorKey: 'accent',        todayHours: 1.5 },
  { id: 's2', name: 'Spring Boot & Java',           hoursLogged: 28, targetHours: 40, colorKey: 'accentBlue',    todayHours: 1.0 },
  { id: 's3', name: 'System Design',                hoursLogged: 15, targetHours: 30, colorKey: 'accentEmerald', todayHours: 0.5 },
  { id: 's4', name: 'Aptitude & Reasoning',         hoursLogged: 10, targetHours: 20, fixedColor: '#f59e0b',     todayHours: 0.5 },
];

export const WEEKLY_STUDY_HOURS = [3, 4.5, 2, 5, 3.5, 4, 3.5];

// ─── GOALS ───────────────────────────────────────────────────────
export const INITIAL_GOALS = [
  { id: 'g1', title: 'DSA Mastery',         category: 'DSA',       progress: 72, colorKey: 'accent',        icon: '🧮', completed: false, targetDate: '2026-07-01' },
  { id: 'g2', title: 'Project Portfolio',   category: 'Projects',  progress: 65, colorKey: 'accentBlue',    icon: '🚀', completed: false, targetDate: '2026-07-15' },
  { id: 'g3', title: 'Aptitude Prep',       category: 'Aptitude',  progress: 58, fixedColor: '#f59e0b',     icon: '🧠', completed: false, targetDate: '2026-06-30' },
  { id: 'g4', title: 'Interview Readiness', category: 'Interview', progress: 70, colorKey: 'accentEmerald', icon: '🎯', completed: false, targetDate: '2026-08-01' },
];

export const INITIAL_MILESTONES = [
  { id: 'm1', title: 'Complete DSA 200 Questions',  done: true,  targetDate: 'Feb 2026' },
  { id: 'm2', title: 'Build 3 Full-Stack Projects', done: true,  targetDate: 'Mar 2026' },
  { id: 'm3', title: '100 Mock Interviews',          done: false, targetDate: 'May 2026' },
  { id: 'm4', title: 'Apply to Top 50 Companies',   done: false, targetDate: 'Jun 2026' },
  { id: 'm5', title: 'Land First Job Offer',        done: false, targetDate: 'Jul 2026' },
];

export const INITIAL_SKILLS = [
  { id: 'sk1', name: 'Java / Spring Boot', progress: 78, colorKey: 'accentBlue'    },
  { id: 'sk2', name: 'Data Structures',    progress: 72, colorKey: 'accent'        },
  { id: 'sk3', name: 'System Design',      progress: 55, colorKey: 'accentEmerald' },
  { id: 'sk4', name: 'SQL & Databases',    progress: 68, fixedColor: '#f59e0b'     },
  { id: 'sk5', name: 'Problem Solving',    progress: 80, colorKey: 'accentPink'    },
  { id: 'sk6', name: 'Communication',      progress: 85, fixedColor: '#8b5cf6'     },
];

// ─── EXPENSES ────────────────────────────────────────────────────
export const INITIAL_EXPENSES = [
  { id: 'e1',  title: 'Lunch — Mess',       amount: 80,   category: 'Food',           type: 'expense', date: '2026-06-07', note: ''               },
  { id: 'e2',  title: 'Bus Pass',            amount: 200,  category: 'Transport',      type: 'expense', date: '2026-06-06', note: 'Monthly pass'   },
  { id: 'e3',  title: 'Udemy DSA Course',   amount: 499,  category: 'Books/Course',   type: 'expense', date: '2026-06-05', note: '70% off deal'   },
  { id: 'e4',  title: 'Dinner — Zomato',    amount: 220,  category: 'Food',           type: 'expense', date: '2026-06-07', note: ''               },
  { id: 'e5',  title: 'Steam Game',         amount: 349,  category: 'Entertainment',  type: 'expense', date: '2026-06-04', note: 'Weekend stress' },
  { id: 'e6',  title: 'Gym Supplement',     amount: 850,  category: 'Health',         type: 'expense', date: '2026-06-03', note: 'Protein powder' },
  { id: 'e7',  title: 'Freelance Payment',  amount: 5000, category: 'Income',         type: 'income',  date: '2026-06-01', note: 'React project'  },
  { id: 'e8',  title: 'College Stipend',    amount: 10000,category: 'Income',         type: 'income',  date: '2026-06-01', note: 'Monthly'        },
  { id: 'e9',  title: 'Breakfast',          amount: 60,   category: 'Food',           type: 'expense', date: '2026-06-07', note: ''               },
  { id: 'e10', title: 'Auto Rickshaw',       amount: 120,  category: 'Transport',      type: 'expense', date: '2026-06-06', note: ''               },
];

// ─── MONITOR TARGETS ─────────────────────────────────────────────
export const INITIAL_MONITOR_TARGETS = [
  { id: 'mo1', label: 'Study Hours',    target: 5,   done: 3.5, unit: 'hrs', colorKey: 'accentBlue',    icon: '📖' },
  { id: 'mo2', label: 'Coding Hours',   target: 3,   done: 2.5, unit: 'hrs', colorKey: 'accent',        icon: '💻' },
  { id: 'mo3', label: 'Reading',        target: 45,  done: 30,  unit: 'min', colorKey: 'accentEmerald', icon: '📚' },
  { id: 'mo4', label: 'Walking',        target: 5,   done: 2.5, unit: 'km',  fixedColor: '#f59e0b',     icon: '🚶' },
  { id: 'mo5', label: 'Daily Expenses', target: 400, done: 520, unit: '₹',   colorKey: 'accentPink',    icon: '💸' },
  { id: 'mo6', label: 'Screen Time',    target: 4,   done: 6.5, unit: 'hrs', fixedColor: '#ef4444',     icon: '📱' },
];

// ─── USER ────────────────────────────────────────────────────────
export const INITIAL_USER = {
  id:     'u1',
  name:   'Mahi Sharma',
  email:  'mahi@lifeos.dev',
  avatar: 'M',
  plan:   'pro',
  xp:     480,
  level:  12,
};
