// src/pages/StudyPage.jsx — fully dynamic
import { useState, useEffect, useRef } from 'react'
import { useApp } from '../contexts/AppContext'
import { SparkLine } from '../components/Charts'

const TIMER_MODES = [
  { id: 'pomodoro', label: 'Focus', seconds: 25 * 60 },
  { id: 'short',    label: 'Short', seconds: 5  * 60 },
  { id: 'long',     label: 'Long',  seconds: 15 * 60 },
]
const WEEK_DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

// ── Pomodoro Timer ────────────────────────────────────────────────
const PomodoroTimer = ({ t, isDark, subjects, onSessionComplete }) => {
  const [modeId,     setModeId]     = useState('pomodoro')
  const [running,    setRunning]    = useState(false)
  const [time,       setTime]       = useState(25 * 60)
  const [subjectId,  setSubjectId]  = useState(subjects[0]?.id || '')
  const timerRef = useRef(null)

  const currentMode = TIMER_MODES.find(m => m.id === modeId)

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTime(p => {
          if (p <= 1) {
            clearInterval(timerRef.current)
            setRunning(false)
            // Log session when timer finishes
            if (modeId === 'pomodoro') onSessionComplete(subjectId, 25)
            return 0
          }
          return p - 1
        })
      }, 1000)
    } else clearInterval(timerRef.current)
    return () => clearInterval(timerRef.current)
  }, [running, modeId, subjectId, onSessionComplete])

  const switchMode = (id) => {
    const m = TIMER_MODES.find(m => m.id === id)
    setModeId(id); setRunning(false); setTime(m.seconds)
  }

  const mins = String(Math.floor(time / 60)).padStart(2, '0')
  const secs = String(time % 60).padStart(2, '0')
  const pct  = 1 - time / currentMode.seconds
  const r    = 66; const circ = 2 * Math.PI * r

  const todayStudy = subjects.reduce((s, sub) => s + (sub.todayHours || 0), 0)

  return (
    <div className="card" style={{ padding:28, textAlign:'center',
      background: isDark ? `linear-gradient(135deg,${t.accent}18,${t.accentBlue}08)` : `linear-gradient(135deg,${t.accent}08,${t.accentBlue}04)`,
      borderColor: `${t.accent}30` }}>

      {/* Mode tabs */}
      <div style={{ display:'flex', justifyContent:'center', gap:6, marginBottom:16 }}>
        {TIMER_MODES.map(m => (
          <button key={m.id} className={modeId===m.id?'btn-primary':'btn-ghost'}
            style={{ fontSize:11, padding:'6px 12px' }} onClick={() => switchMode(m.id)}>{m.label}</button>
        ))}
      </div>

      {/* Subject selector */}
      <select className="input" value={subjectId} onChange={e => setSubjectId(e.target.value)}
        style={{ marginBottom:16, fontSize:12, textAlign:'center' }}>
        {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>

      {/* Ring timer */}
      <div className="ring-container" style={{ width:160, height:160, margin:'0 auto 20px' }}>
        <svg viewBox="0 0 160 160" style={{ width:160, height:160, transform:'rotate(-90deg)' }}>
          <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
          <circle cx="80" cy="80" r={r} fill="none" stroke={t.accent} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
            style={{ filter:`drop-shadow(0 0 8px ${t.accent}80)`, transition:'stroke-dashoffset .5s' }} />
        </svg>
        <div style={{ position:'absolute', textAlign:'center' }}>
          <div className="font-mono" style={{ fontWeight:700, fontSize:32, color:t.text }}>{mins}:{secs}</div>
          <div style={{ fontSize:11, color:t.textMuted, marginTop:4 }}>
            {modeId === 'pomodoro' ? 'Focus Time' : 'Break Time'}
          </div>
        </div>
      </div>

      <div style={{ display:'flex', justifyContent:'center', gap:10 }}>
        <button className="btn-primary" style={{ fontSize:14, padding:'11px 28px' }}
          onClick={() => setRunning(r => !r)}>
          {running ? '⏸ Pause' : '▶ Start'}
        </button>
        <button className="btn-ghost" style={{ padding:'11px 14px' }}
          onClick={() => { setRunning(false); setTime(currentMode.seconds) }}>↺</button>
      </div>

      <div style={{ marginTop:20, padding:'12px 14px',
        background: isDark?'rgba(255,255,255,0.04)':'rgba(0,0,0,0.04)', borderRadius:10 }}>
        <div style={{ fontSize:12, color:t.textMuted, marginBottom:4 }}>Today's Study Time</div>
        <div className="font-display" style={{ fontWeight:800, fontSize:22, color:t.accentBlue }}>
          {todayStudy.toFixed(1)} / 5.0 hrs
        </div>
        <div className="progress-bar" style={{ marginTop:8 }}>
          <div className="progress-fill" style={{ width:`${Math.min((todayStudy/5)*100,100)}%`,
            background:t.gradSecondary, transition:'width .5s ease' }} />
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────
const StudyPage = ({ t, isDark, navigate }) => {
  const { state, actions } = useApp()
  const { subjects, weeklyStudy } = state

  return (
    <div style={{ padding:24 }} className="animate-fade-in">
      <h2 className="font-display" style={{ fontSize:22, fontWeight:800, color:t.text, marginBottom:24 }}>
        Study Tracker
      </h2>

      <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:20 }}>
        <PomodoroTimer t={t} isDark={isDark} subjects={subjects}
          onSessionComplete={(subjectId, minutes) => actions.logStudySession(subjectId, minutes)} />

        <div>
          {/* Subject progress */}
          <div className="card" style={{ padding:20, marginBottom:16 }}>
            <div className="section-title" style={{ marginBottom:4 }}>Subject Progress</div>
            <div className="section-subtitle" style={{ marginBottom:16 }}>Hours logged this semester</div>
            {subjects.map(s => {
              const color = s.fixedColor ?? t[s.colorKey] ?? t.accent
              const pct   = Math.round((s.hoursLogged / (s.targetHours || 1)) * 100)
              return (
                <div key={s.id} style={{ marginBottom:18 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
                    <span style={{ fontSize:13.5, fontWeight:500, color:t.text }}>{s.name}</span>
                    <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                      <span className="tag" style={{ background:`${color}15`, color }}>+{s.todayHours}h today</span>
                      <span className="font-mono" style={{ fontSize:12, color:t.textMuted }}>
                        {s.hoursLogged}/{s.targetHours}h
                      </span>
                    </div>
                  </div>
                  <div className="progress-bar" style={{ height:8 }}>
                    <div className="progress-fill" style={{ width:`${Math.min(pct,100)}%`,
                      background:`linear-gradient(90deg,${color},${color}cc)`,
                      boxShadow:`0 0 8px ${color}50`, transition:'width .5s ease' }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Weekly graph */}
          <div className="card" style={{ padding:20 }}>
            <div className="section-title" style={{ marginBottom:4 }}>Weekly Progress</div>
            <div className="section-subtitle" style={{ marginBottom:16 }}>Hours per day this week</div>
            <SparkLine data={weeklyStudy} color={t.accentBlue} height={70} />
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:8 }}>
              {WEEK_DAYS.map(d => <span key={d} style={{ fontSize:10, color:t.textDim }}>{d}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudyPage
