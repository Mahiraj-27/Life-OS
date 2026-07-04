// src/utils/index.js  — pure utility functions (no React deps)

export const nanoid = (len = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const fmtDate = (iso) => {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const relativeDate = (isoDate) => {
  if (!isoDate) return '';
  const today = todayISO();
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowISO = tomorrow.toISOString().slice(0, 10);
  if (isoDate === today) return 'Today';
  if (isoDate === tomorrowISO) return 'Tomorrow';
  const d = new Date(isoDate);
  const diff = Math.round((d - new Date(today)) / 86400000);
  if (diff > 0 && diff <= 6) return d.toLocaleDateString('en-IN', { weekday: 'short' });
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
};

export const isOverdue = (isoDate) => isoDate < todayISO();

export const MONTH_ABBR = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export const fmtINR = (n) => {
  if (!n) return '₹0';
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000)   return `₹${(n / 1000).toFixed(1)}k`;
  return `₹${Math.round(n)}`;
};

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
export const r1    = (n) => Math.round(n * 10) / 10;

// ── Monitor status ──────────────────────────────────────────────
export const deriveMonitorStatus = (done, target) => {
  if (!target) return 'on-track';
  const pct = (done / target) * 100;
  if (pct > 100) return 'exceeded';
  if (pct < 50)  return 'warning';
  return 'on-track';
};

// ── Life Score ──────────────────────────────────────────────────
export const calculateLifeScore = ({ productivityPct, learningPct, healthPct, financePct }) =>
  Math.round(clamp(productivityPct * 0.30 + learningPct * 0.30 + healthPct * 0.25 + financePct * 0.15, 0, 100));

export const calcProductivity = (tasks) => {
  const today = todayISO();
  const todayTasks = tasks.filter(t => t.dueDate === today);
  if (!todayTasks.length) return 70;
  return Math.round((todayTasks.filter(t => t.done).length / todayTasks.length) * 100);
};

export const calcFinanceScore = (spend, income) => {
  if (!income) return 50;
  const r = spend / income;
  if (r <= 0.5) return 100;
  if (r <= 0.7) return 85;
  if (r <= 0.9) return 65;
  return 40;
};

export const calcHealthScore = (habits) =>
  habits.length ? Math.round(habits.reduce((s, h) => s + h.completionPct, 0) / habits.length) : 70;

export const calcLearningScore = (subjects) =>
  subjects.length
    ? Math.round(subjects.reduce((s, sub) => s + Math.min(sub.hoursLogged / (sub.targetHours || 1), 1) * 100, 0) / subjects.length)
    : 60;

// ── Dashboard stats builder ─────────────────────────────────────
export const buildDashboardStats = ({ tasks, habits, subjects, expenses }) => {
  const today = todayISO();
  const todayTasks     = tasks.filter(t => t.dueDate === today);
  const tasksCompleted = todayTasks.filter(t => t.done).length;
  const tasksTotal     = todayTasks.length;

  const studyHoursToday  = r1(subjects.reduce((s, sub) => s + (sub.todayHours || 0), 0));
  const studyHoursTarget = 5;
  const topHabitStreak   = habits.reduce((m, h) => Math.max(m, h.currentStreak), 0);

  const curMonth    = new Date().toISOString().slice(0, 7);
  const monthExp    = expenses.filter(e => e.date?.startsWith(curMonth));
  const monthlySpend  = monthExp.filter(e => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
  const monthlyIncome = monthExp.filter(e => e.type === 'income' ).reduce((s, e) => s + e.amount, 0) || 15000;

  const productivityPct = calcProductivity(tasks);
  const learningPct     = calcLearningScore(subjects);
  const healthPct       = calcHealthScore(habits);
  const financePct      = calcFinanceScore(monthlySpend, monthlyIncome);
  const lifeScore       = calculateLifeScore({ productivityPct, learningPct, healthPct, financePct });

  return {
    lifeScore,
    tasksCompleted, tasksTotal,
    studyHoursToday, studyHoursTarget,
    topHabitStreak,
    monthlySpend, monthlyIncome,
    productivityPct, learningPct, healthPct, financePct,
    taskHistory:  [4,5,6, tasksCompleted||7, 6,8, tasksCompleted||7],
    studyHistory: [3,4.5,2,5,3.5,4, studyHoursToday||3.5],
    habitHistory: [10,11,12,13,13,14, topHabitStreak],
    spendHistory: [5,6,6.5,7,7.5,8,  r1(monthlySpend/1000)],
  };
};

// ── Weekly expense chart data ────────────────────────────────────
export const buildWeeklyExpenses = (expenses) => {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const iso   = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 3);
    const value = expenses.filter(e => e.date === iso && e.type === 'expense').reduce((s, e) => s + e.amount, 0);
    return { label, value };
  });
};

// ── Expense category summary ─────────────────────────────────────
export const buildExpenseSummary = (expenses) => {
  const curMonth = new Date().toISOString().slice(0, 7);
  const monthExp = expenses.filter(e => e.date?.startsWith(curMonth) && e.type === 'expense');
  const catMap   = {};
  monthExp.forEach(e => { catMap[e.category] = (catMap[e.category] || 0) + e.amount; });
  const total = Object.values(catMap).reduce((s, v) => s + v, 0) || 1;
  return Object.entries(catMap).map(([name, amount]) => ({
    name, amount, pct: Math.round((amount / total) * 100),
  }));
};
