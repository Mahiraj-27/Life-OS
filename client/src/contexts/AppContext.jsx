// src/contexts/AppContext.jsx
// Global state — useReducer + Backend API integration.

import {
  createContext, useContext, useReducer,
  useCallback, useEffect, useMemo,
} from 'react';

import {
  INITIAL_USER,
} from '../store/mockData';

import { buildDashboardStats, buildWeeklyExpenses, buildExpenseSummary, deriveMonitorStatus } from '../utils/index';

import axiosInstance from '../api/axiosInstance';
import {
  fetchTasks, createTask, updateTask, deleteTask
} from '../services/taskService';
import {
  fetchNotes, createNote, updateNote, deleteNote
} from '../services/noteService';
import {
  fetchHabits, createHabit, toggleHabit as apiToggleHabit, deleteHabit
} from '../services/habitService';
import {
  fetchStudyDashboard, createSubject, updateSubject, deleteSubject, logStudySession as apiLogStudySession
} from '../services/studyService';
import {
  fetchGoalsDashboard, createGoal, updateGoal, deleteGoal,
  createMilestone, toggleMilestone as apiToggleMilestone, deleteMilestone,
  createSkill, updateSkill, deleteSkill
} from '../services/goalService';
import {
  fetchExpensesDashboard, createExpense, updateExpense, deleteExpense
} from '../services/expenseService';
import {
  fetchMonitorTargets, updateMonitorTarget as apiUpdateMonitorTarget
} from '../services/monitorService';
import {
  fetchSettings, updateSettings as apiUpdateSettings
} from '../services/settingsService';
import {
  login as apiLogin, logout as apiLogout
} from '../services/authService';

// ─── initial state ────────────────────────────────────────────────
const buildInitial = () => ({
  user:           INITIAL_USER,
  tasks:          [],
  notes:          [],
  habits:         [],
  subjects:       [],
  weeklyStudy:    [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  goals:          [],
  milestones:     [],
  skills:         [],
  expenses:       [],
  monitorTargets: [],
  settings:       { isDark: true, language: 'en', emailNotifications: true, systemNotifications: true }
});

// ─── reducer ──────────────────────────────────────────────────────
function reducer(state, { type, payload }) {
  switch (type) {
    case 'SET_INITIAL_DATA':
      return {
        ...state,
        tasks: payload.tasks,
        notes: payload.notes,
        habits: payload.habits,
        subjects: payload.subjects,
        weeklyStudy: payload.weeklyStudy,
        goals: payload.goals,
        milestones: payload.milestones,
        skills: payload.skills,
        expenses: payload.expenses,
        monitorTargets: payload.monitorTargets,
        settings: payload.settings
      };

    // ── tasks ──
    case 'ADD_TASK':       return { ...state, tasks: [payload, ...state.tasks] };
    case 'UPDATE_TASK':    return { ...state, tasks: state.tasks.map(t => t.id === payload.id ? payload : t) };
    case 'DELETE_TASK':    return { ...state, tasks: state.tasks.filter(t => t.id !== payload) };

    // ── notes ──
    case 'ADD_NOTE':       return { ...state, notes: [payload, ...state.notes] };
    case 'UPDATE_NOTE':    return { ...state, notes: state.notes.map(n => n.id === payload.id ? payload : n) };
    case 'DELETE_NOTE':    return { ...state, notes: state.notes.filter(n => n.id !== payload) };

    // ── habits ──
    case 'ADD_HABIT':      return { ...state, habits: [payload, ...state.habits] };
    case 'UPDATE_HABIT':   return { ...state, habits: state.habits.map(h => h.id === payload.id ? payload : h) };
    case 'DELETE_HABIT':   return { ...state, habits: state.habits.filter(h => h.id !== payload) };

    // ── study ──
    case 'SET_STUDY_DASHBOARD':
      return { ...state, subjects: payload.subjects, weeklyStudy: payload.weeklyStudy };
    case 'UPDATE_SUBJECT': return { ...state, subjects: state.subjects.map(s => s.id === payload.id ? payload : s) };

    // ── goals ──
    case 'SET_GOALS_DASHBOARD':
      return { ...state, goals: payload.goals, milestones: payload.milestones, skills: payload.skills };
    case 'ADD_GOAL':       return { ...state, goals: [payload, ...state.goals] };
    case 'UPDATE_GOAL':    return { ...state, goals: state.goals.map(g => g.id === payload.id ? payload : g) };
    case 'DELETE_GOAL':    return { ...state, goals: state.goals.filter(g => g.id !== payload) };
    case 'UPDATE_MILESTONE': return { ...state, milestones: state.milestones.map(m => m.id === payload.id ? payload : m) };
    case 'UPDATE_SKILL':   return { ...state, skills: state.skills.map(s => s.id === payload.id ? payload : s) };

    // ── expenses ──
    case 'SET_EXPENSES_DASHBOARD':
      return { ...state, expenses: payload.expenses };
    case 'ADD_EXPENSE':    return { ...state, expenses: [payload, ...state.expenses] };
    case 'UPDATE_EXPENSE': return { ...state, expenses: state.expenses.map(e => e.id === payload.id ? payload : e) };
    case 'DELETE_EXPENSE': return { ...state, expenses: state.expenses.filter(e => e.id !== payload) };

    // ── monitor ──
    case 'SET_MONITOR_TARGETS':
      return { ...state, monitorTargets: payload };
    case 'UPDATE_MONITOR': return { ...state, monitorTargets: state.monitorTargets.map(m => m.id === payload.id ? payload : m) };

    // ── user ──
    case 'UPDATE_USER':    return { ...state, user: { ...state.user, ...payload } };

    // ── settings ──
    case 'UPDATE_SETTINGS': return { ...state, settings: { ...state.settings, ...payload } };

    // ── logout ──
    case 'RESET_STATE':    return buildInitial();

    default: return state;
  }
}

// ─── context ──────────────────────────────────────────────────────
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, null, buildInitial);

  // ── fetch user profile details ────────────────────────────────
  const refreshUserProfile = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/auth/me');
      dispatch({ type: 'UPDATE_USER', payload: res.data });
    } catch (err) {
      console.error('Failed to sync profile', err);
    }
  }, []);

  // ── load all dashboard modules at startup ──────────────────────
  const fetchInitialData = useCallback(async () => {
    try {
      const [tasks, notes, habits, studyDash, goalsDash, expensesDash, monitorTargets, settings, userProfile] = await Promise.all([
        fetchTasks(),
        fetchNotes(),
        fetchHabits(),
        fetchStudyDashboard(),
        fetchGoalsDashboard(),
        fetchExpensesDashboard(),
        fetchMonitorTargets(),
        fetchSettings(),
        axiosInstance.get('/auth/me').then(r => r.data)
      ]);

      dispatch({
        type: 'SET_INITIAL_DATA',
        payload: {
          tasks,
          notes,
          habits,
          subjects: studyDash.subjects,
          weeklyStudy: studyDash.weeklyStudyHours,
          goals: goalsDash.goals,
          milestones: goalsDash.milestones,
          skills: goalsDash.skills,
          expenses: expensesDash.expenses,
          monitorTargets,
          settings
        }
      });
      dispatch({ type: 'UPDATE_USER', payload: userProfile });
    } catch (err) {
      console.error('Error loading cloud storage layers', err);
    }
  }, []);

  // ══ AUTH ACTIONS ════════════════════════════════════════════════
  const login = useCallback(async (email, password) => {
    const user = await apiLogin(email, password);
    dispatch({ type: 'UPDATE_USER', payload: user });
    await fetchInitialData();
    return user;
  }, [fetchInitialData]);

  const logout = useCallback(async () => {
    await apiLogout();
    dispatch({ type: 'RESET_STATE' });
  }, []);

  // ══ TASK ACTIONS ═════════════════════════════════════════════════
  const addTask = useCallback(async (data) => {
    const res = await createTask(data);
    dispatch({ type: 'ADD_TASK', payload: res });
    return res;
  }, []);

  const editTask = useCallback(async (id, patch) => {
    const res = await updateTask(id, patch);
    dispatch({ type: 'UPDATE_TASK', payload: res });
  }, []);

  const removeTask = useCallback(async (id) => {
    await deleteTask(id);
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const toggleTask = useCallback(async (id) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    const done = !task.done;
    const res = await updateTask(id, { ...task, done, status: done ? 'Done' : 'Todo' });
    dispatch({ type: 'UPDATE_TASK', payload: res });
  }, [state.tasks]);

  const moveTask = useCallback(async (id, newStatus) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    const res = await updateTask(id, { ...task, status: newStatus, done: newStatus === 'Done' });
    dispatch({ type: 'UPDATE_TASK', payload: res });
  }, [state.tasks]);

  // ══ NOTE ACTIONS ═════════════════════════════════════════════════
  const addNote = useCallback(async (data) => {
    const res = await createNote(data);
    dispatch({ type: 'ADD_NOTE', payload: res });
    return res;
  }, []);

  const editNote = useCallback(async (id, patch) => {
    const res = await updateNote(id, patch);
    dispatch({ type: 'UPDATE_NOTE', payload: res });
  }, []);

  const removeNote = useCallback(async (id) => {
    await deleteNote(id);
    dispatch({ type: 'DELETE_NOTE', payload: id });
  }, []);

  // ══ HABIT ACTIONS ════════════════════════════════════════════════
  const addHabit = useCallback(async (data) => {
    const res = await createHabit(data);
    dispatch({ type: 'ADD_HABIT', payload: res });
    await refreshUserProfile();
    return res;
  }, [refreshUserProfile]);

  const toggleHabit = useCallback(async (id) => {
    const res = await apiToggleHabit(id);
    dispatch({ type: 'UPDATE_HABIT', payload: res });
    await refreshUserProfile();
  }, [refreshUserProfile]);

  const removeHabit = useCallback(async (id) => {
    await deleteHabit(id);
    dispatch({ type: 'DELETE_HABIT', payload: id });
  }, []);

  // ══ STUDY ACTIONS ════════════════════════════════════════════════
  const logStudySession = useCallback(async (subjectId, minutes) => {
    await apiLogStudySession(subjectId, minutes);
    
    const studyDash = await fetchStudyDashboard();
    dispatch({
      type: 'SET_STUDY_DASHBOARD',
      payload: { subjects: studyDash.subjects, weeklyStudy: studyDash.weeklyStudyHours }
    });

    const monitors = await fetchMonitorTargets();
    dispatch({ type: 'SET_MONITOR_TARGETS', payload: monitors });
    await refreshUserProfile();
  }, [refreshUserProfile]);

  // ══ GOAL ACTIONS ═════════════════════════════════════════════════
  const addGoal = useCallback(async (data) => {
    const res = await createGoal(data);
    dispatch({ type: 'ADD_GOAL', payload: res });
    await refreshUserProfile();
    return res;
  }, [refreshUserProfile]);

  const editGoal = useCallback(async (id, patch) => {
    const res = await updateGoal(id, patch);
    dispatch({ type: 'UPDATE_GOAL', payload: res });
  }, []);

  const removeGoal = useCallback(async (id) => {
    await deleteGoal(id);
    dispatch({ type: 'DELETE_GOAL', payload: id });
  }, []);

  const toggleMilestone = useCallback(async (id) => {
    const res = await apiToggleMilestone(id);
    dispatch({ type: 'UPDATE_MILESTONE', payload: res });
    
    const goalsDash = await fetchGoalsDashboard();
    dispatch({
      type: 'SET_GOALS_DASHBOARD',
      payload: { goals: goalsDash.goals, milestones: goalsDash.milestones, skills: goalsDash.skills }
    });
    await refreshUserProfile();
  }, [refreshUserProfile]);

  const editSkill = useCallback(async (id, patch) => {
    const res = await updateSkill(id, patch);
    dispatch({ type: 'UPDATE_SKILL', payload: res });

    const goalsDash = await fetchGoalsDashboard();
    dispatch({
      type: 'SET_GOALS_DASHBOARD',
      payload: { goals: goalsDash.goals, milestones: goalsDash.milestones, skills: goalsDash.skills }
    });
  }, []);

  // ══ EXPENSE ACTIONS ══════════════════════════════════════════════
  const addExpense = useCallback(async (data) => {
    const res = await createExpense(data);
    dispatch({ type: 'ADD_EXPENSE', payload: res });

    const expensesDash = await fetchExpensesDashboard();
    dispatch({ type: 'SET_EXPENSES_DASHBOARD', payload: expensesDash });

    const monitors = await fetchMonitorTargets();
    dispatch({ type: 'SET_MONITOR_TARGETS', payload: monitors });
    await refreshUserProfile();
    return res;
  }, [refreshUserProfile]);

  const editExpense = useCallback(async (id, patch) => {
    const res = await updateExpense(id, patch);
    dispatch({ type: 'UPDATE_EXPENSE', payload: res });

    const expensesDash = await fetchExpensesDashboard();
    dispatch({ type: 'SET_EXPENSES_DASHBOARD', payload: expensesDash });
  }, []);

  const removeExpense = useCallback(async (id) => {
    await deleteExpense(id);
    dispatch({ type: 'DELETE_EXPENSE', payload: id });

    const expensesDash = await fetchExpensesDashboard();
    dispatch({ type: 'SET_EXPENSES_DASHBOARD', payload: expensesDash });
  }, []);

  // ══ MONITOR ACTIONS ══════════════════════════════════════════════
  const updateMonitorTarget = useCallback(async (id, patch) => {
    const res = await apiUpdateMonitorTarget(id, patch);
    dispatch({ type: 'UPDATE_MONITOR', payload: res });
  }, []);

  // ══ SETTINGS ACTIONS ═════════════════════════════════════════════
  const updateSettings = useCallback(async (data) => {
    const res = await apiUpdateSettings(data);
    dispatch({ type: 'UPDATE_SETTINGS', payload: res });
  }, []);

  // ── LISTEN FOR UNAUTHORIZED LOGOUT EVENTS ───────────────────────
  useEffect(() => {
    const handleUnauthorized = () => {
      dispatch({ type: 'RESET_STATE' });
    };
    window.addEventListener('lifeos-unauthorized', handleUnauthorized);
    return () => window.removeEventListener('lifeos-unauthorized', handleUnauthorized);
  }, []);

  // ══ DERIVED / COMPUTED ═══════════════════════════════════════════
  const dashboardStats = useMemo(() =>
    buildDashboardStats({ tasks: state.tasks, habits: state.habits, subjects: state.subjects, expenses: state.expenses }),
    [state.tasks, state.habits, state.subjects, state.expenses]
  );

  const weeklyExpenseData = useMemo(() => buildWeeklyExpenses(state.expenses), [state.expenses]);
  const expenseSummary    = useMemo(() => buildExpenseSummary(state.expenses),  [state.expenses]);

  const monitorWithStatus = useMemo(() =>
    state.monitorTargets.map(m => ({ ...m, status: deriveMonitorStatus(m.done, m.target) })),
    [state.monitorTargets]
  );

  const placementScore = useMemo(() => {
    if (!state.goals.length) return 0;
    return Math.round(state.goals.reduce((s, g) => s + g.progress, 0) / state.goals.length);
  }, [state.goals]);

  const xpInfo = useMemo(() => ({
    xp:     state.user.xp,
    level:  state.user.level,
    toNext: 500 - (state.user.xp % 500),
  }), [state.user]);

  // ══ BUNDLE ═══════════════════════════════════════════════════════
  const value = useMemo(() => ({
    state: { ...state, monitorTargets: monitorWithStatus },
    dashboardStats,
    weeklyExpenseData,
    expenseSummary,
    placementScore,
    xpInfo,
    actions: {
      login, logout, fetchInitialData, refreshUserProfile,
      addTask, editTask, removeTask, toggleTask, moveTask,
      addNote, editNote, removeNote,
      toggleHabit, addHabit, removeHabit,
      logStudySession,
      addGoal, editGoal, removeGoal, toggleMilestone, editSkill,
      addExpense, editExpense, removeExpense,
      updateMonitorTarget, updateSettings
    },
  }), [
    state, monitorWithStatus, dashboardStats, weeklyExpenseData,
    expenseSummary, placementScore, xpInfo,
    login, logout, fetchInitialData, refreshUserProfile,
    addTask, editTask, removeTask, toggleTask, moveTask,
    addNote, editNote, removeNote,
    toggleHabit, addHabit, removeHabit,
    logStudySession,
    addGoal, editGoal, removeGoal, toggleMilestone, editSkill,
    addExpense, editExpense, removeExpense,
    updateMonitorTarget, updateSettings
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
};

export default AppContext;
