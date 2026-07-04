/**
 * @file types/index.js
 * JSDoc type definitions — acts as the contract between frontend and
 * Spring Boot backend.  Replace with .ts when migrating to TypeScript.
 */

/**
 * @typedef {'high'|'med'|'low'} Priority
 * @typedef {'Todo'|'In Progress'|'Done'} TaskStatus
 * @typedef {'on-track'|'warning'|'exceeded'} MonitorStatus
 * @typedef {'income'|'expense'} TransactionType
 */

/**
 * @typedef {Object} User
 * @property {string}  id
 * @property {string}  name
 * @property {string}  email
 * @property {string}  avatar
 * @property {'free'|'pro'} plan
 * @property {number}  xp
 * @property {number}  level
 */

/**
 * @typedef {Object} Task
 * @property {string}   id
 * @property {string}   title
 * @property {Priority} priority
 * @property {TaskStatus} status
 * @property {string}   tag
 * @property {string}   dueDate      — ISO date string
 * @property {boolean}  done
 * @property {string}   [description]
 * @property {string}   createdAt
 * @property {string}   updatedAt
 */

/**
 * @typedef {Object} Note
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string} tag
 * @property {string} colorKey   — theme token key e.g. "accent"
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * @typedef {Object} Habit
 * @property {string}  id
 * @property {string}  name
 * @property {string}  colorKey
 * @property {number}  currentStreak
 * @property {number}  bestStreak
 * @property {boolean} completedToday
 * @property {number}  completionPct
 * @property {string[]} history   — array of ISO date strings when done
 */

/**
 * @typedef {Object} Subject
 * @property {string} id
 * @property {string} name
 * @property {number} hoursLogged
 * @property {number} targetHours
 * @property {string} colorKey
 * @property {number} todayHours
 */

/**
 * @typedef {Object} StudySession
 * @property {string} id
 * @property {string} subjectId
 * @property {number} durationMinutes
 * @property {string} date          — ISO date string
 * @property {'pomodoro'|'free'} mode
 */

/**
 * @typedef {Object} Goal
 * @property {string}  id
 * @property {string}  title
 * @property {string}  category    — e.g. "DSA" | "Projects" | "Aptitude" | "Interview"
 * @property {number}  progress    — 0-100
 * @property {string}  colorKey
 * @property {string}  icon
 * @property {boolean} completed
 * @property {string}  targetDate
 */

/**
 * @typedef {Object} Milestone
 * @property {string}  id
 * @property {string}  title
 * @property {boolean} done
 * @property {string}  targetDate
 */

/**
 * @typedef {Object} Skill
 * @property {string} id
 * @property {string} name
 * @property {number} progress   — 0-100
 * @property {string} colorKey
 */

/**
 * @typedef {Object} Expense
 * @property {string}          id
 * @property {string}          title
 * @property {number}          amount
 * @property {string}          category
 * @property {TransactionType} type
 * @property {string}          date    — ISO date string
 * @property {string}          [note]
 */

/**
 * @typedef {Object} MonitorTarget
 * @property {string}        id
 * @property {string}        label
 * @property {number}        target
 * @property {number}        done
 * @property {string}        unit
 * @property {string}        icon
 * @property {string}        colorKey
 * @property {string}        [fixedColor]
 */

/**
 * @typedef {Object} DashboardStats
 * @property {number}  lifeScore
 * @property {number}  tasksCompleted
 * @property {number}  tasksTotal
 * @property {number}  studyHoursToday
 * @property {number}  studyHoursTarget
 * @property {number}  topHabitStreak
 * @property {number}  monthlySpend
 * @property {number}  monthlyIncome
 * @property {number}  productivityPct
 * @property {number}  healthPct
 * @property {number}  learningPct
 * @property {number}  financePct
 */
