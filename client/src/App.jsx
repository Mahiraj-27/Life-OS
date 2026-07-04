import { useState, useEffect, useCallback } from 'react'
import { AppProvider, useApp } from './contexts/AppContext'
import GlobalStyle from './GlobalStyle'
import { theme } from './theme'

import Navbar   from './components/Navbar'
import Sidebar  from './components/Sidebar'

import AuthPage     from './pages/auth/AuthPage'
import Dashboard    from './pages/Dashboard'
import TasksPage    from './pages/TasksPage'
import StudyPage    from './pages/StudyPage'
import HabitsPage   from './pages/HabitsPage'
import GoalsPage    from './pages/GoalsPage'
import ExpensesPage from './pages/ExpensesPage'
import MonitorPage  from './pages/MonitorPage'
import AIPage       from './pages/AIPage'

const PAGE_MAP = {
  Dashboard,
  Tasks:    TasksPage,
  Study:    StudyPage,
  Habits:   HabitsPage,
  Goals:    GoalsPage,
  Expenses: ExpensesPage,
  Monitor:  MonitorPage,
  AI:       AIPage,
}

function InnerApp({ isDark, setIsDark }) {
  const t = isDark ? theme.dark : theme.light
  const [activePage,  setActivePage]  = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [autoOpen, setAutoOpen] = useState(null) // 'task' | 'note' | 'expense' | 'study' | null

  const navigate = (page, modal = null) => {
    setActivePage(page)
    setAutoOpen(modal)
  }

  const PageComponent = PAGE_MAP[activePage] ?? Dashboard

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', position:'relative', zIndex:1 }}>
      <div className="mesh-bg">
        <div className="mesh-orb" style={{ width:500,height:500,background:t.accent,top:'-20%',right:'-10%',animationDelay:'0s' }} />
        <div className="mesh-orb" style={{ width:350,height:350,background:t.accentBlue,bottom:'-10%',left:'5%',animationDelay:'4s' }} />
      </div>

      <Navbar
        isDark={isDark} setIsDark={setIsDark}
        sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
        activePage={activePage} t={t}
      />

      <div style={{ display:'flex', flex:1, overflow:'hidden' }}>
        <Sidebar
          open={sidebarOpen} activePage={activePage}
          setActivePage={(p) => navigate(p, null)}
          t={t} isDark={isDark}
        />
        <main style={{ flex:1, overflowY:'auto', background: isDark ? '#050508' : '#f5f5fc' }}>
          <PageComponent
            t={t} isDark={isDark}
            navigate={navigate}
            autoOpen={autoOpen}
            clearAutoOpen={() => setAutoOpen(null)}
          />
        </main>
      </div>
    </div>
  )
}

function AppContent() {
  const [authPage, setAuthPage] = useState('loading')
  const { state, actions } = useApp()

  const isDark = state?.settings?.isDark ?? true
  const t = isDark ? theme.dark : theme.light

  const setIsDark = useCallback(async (val) => {
    try {
      await actions.updateSettings({ isDark: val })
    } catch (err) {
      console.error('Failed to save theme setting', err)
    }
  }, [actions])

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('lifeos:token')
      if (!token) {
        setAuthPage('login')
        return
      }
      try {
        await actions.fetchInitialData()
        setAuthPage('dashboard')
      } catch (err) {
        setAuthPage('login')
      }
    }
    checkAuth()
  }, [actions])

  useEffect(() => {
    const handleUnauthorized = () => {
      setAuthPage('login')
    }
    window.addEventListener('lifeos-unauthorized', handleUnauthorized)
    return () => window.removeEventListener('lifeos-unauthorized', handleUnauthorized)
  }, [])

  if (authPage === 'loading') {
    return (
      <div
        style={{
          height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: t.bg, color: t.text
        }}
      >
        <div className="font-display" style={{ fontSize: 24, fontWeight: 700 }}>Loading LifeOS...</div>
      </div>
    )
  }

  return (
    <>
      <GlobalStyle isDark={isDark} t={t} />
      {authPage !== 'dashboard' ? (
        <AuthPage type={authPage} setPage={setAuthPage} isDark={isDark} t={t} />
      ) : (
        <InnerApp isDark={isDark} setIsDark={setIsDark} />
      )}
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}


