import { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import Icon from '../components/Icon'

const AIPage = ({ t, isDark, navigate }) => {
  const { state, dashboardStats } = useApp()
  const { lifeScore, studyHoursToday, tasksCompleted, tasksTotal, topHabitStreak } = dashboardStats

  const [input, setInput]     = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `Good morning, ${state.user.name.split(' ')[0]}! 🌟\n\nYou're at ${lifeScore}/100 Life Score today.\n\n📊 Quick snapshot:\n• Tasks: ${tasksCompleted}/${tasksTotal} done today\n• Study: ${studyHoursToday}h logged\n• Habit streak: ${topHabitStreak} days 🔥\n\nWhat would you like to focus on today?`,
    },
  ])

  const send = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setInput('')
    setMessages(p => [
      ...p,
      { role: 'user', text: userMsg },
      {
        role: 'ai',
        text: `Great question! Based on your current data — ${tasksCompleted} tasks done, ${studyHoursToday}h studied, ${topHabitStreak}-day streak — here's what I suggest:\n\n• Stay consistent with your top habits\n• Focus on high-priority tasks first\n• Your Life Score of ${lifeScore}/100 is ${lifeScore >= 80 ? 'excellent' : lifeScore >= 60 ? 'good' : 'needs work'} — keep pushing!\n\nWant me to create a specific plan?`,
      },
    ])
  }

  const sideCards = [
    {
      title: '☀️ Morning Briefing',
      content: (
        <div>
          <div style={{ fontFamily:'Syne,sans-serif', fontWeight:700, fontSize:16, color:t.text, marginBottom:8 }}>
            Good morning, {state.user.name.split(' ')[0]}!
          </div>
          <div style={{ fontSize:12.5, color:t.textMuted, marginBottom:12 }}>
            Life Score: <strong style={{ color:t.accentEmerald }}>{lifeScore}/100</strong>
          </div>
          <div style={{ fontSize:12, fontWeight:600, color:t.textMuted, marginBottom:8 }}>TODAY'S FOCUS</div>
          {state.tasks.filter(t2 => t2.dueDate === new Date().toISOString().slice(0,10) && !t2.done).slice(0,3).map((task, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:7 }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:[t.accent,t.accentBlue,t.accentEmerald][i] }} />
              <span style={{ fontSize:12.5, color:t.text }}>{task.title}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: '📋 Weekly Review',
      content: (
        <div>
          {[
            { label:'Study Hours', val:`${studyHoursToday}/5h`, color:t.accentBlue, pct:(studyHoursToday/5)*100 },
            { label:'Tasks Done',  val:`${tasksCompleted}/${tasksTotal}`, color:t.accent, pct:tasksTotal?(tasksCompleted/tasksTotal)*100:0 },
            { label:'Habit Streak',val:`${topHabitStreak}d 🔥`, color:t.accentEmerald, pct:Math.min((topHabitStreak/21)*100,100) },
          ].map((s,i) => (
            <div key={i} style={{ marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5, fontSize:12 }}>
                <span style={{ color:t.textMuted }}>{s.label}</span>
                <span style={{ color:s.color, fontWeight:600, fontFamily:'Syne,sans-serif' }}>{s.val}</span>
              </div>
              <div className="progress-bar" style={{ height:5 }}>
                <div className="progress-fill" style={{ width:`${Math.min(s.pct,100)}%`, background:s.color }} />
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <div style={{ padding:24, display:'grid', gridTemplateColumns:'1fr 340px', gap:20, height:'calc(100vh - 56px)', overflow:'hidden' }} className="animate-fade-in">

      {/* Chat */}
      <div style={{ display:'flex', flexDirection:'column', minHeight:0 }}>
        <div className="card" style={{ flex:1, padding:20, display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20, paddingBottom:16, borderBottom:`1px solid ${t.border}` }}>
            <div style={{ width:44,height:44,borderRadius:12,background:t.gradPrimary,display:'flex',alignItems:'center',justifyContent:'center',boxShadow:`0 0 16px ${t.accent}50` }}>
              <Icon name="brain" size={22} color="#fff" />
            </div>
            <div>
              <div className="font-display" style={{ fontWeight:800, fontSize:16, color:t.text }}>LifeOS AI Coach</div>
              <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:t.textMuted }}>
                <div style={{ width:7,height:7,borderRadius:'50%',background:t.accentEmerald,animation:'pulse-glow 2s ease-in-out infinite' }} />
                Active · Knows your full life context
              </div>
            </div>
          </div>

          <div style={{ flex:1, overflowY:'auto', display:'flex', flexDirection:'column', gap:16, paddingRight:4 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', flexDirection:m.role==='user'?'row-reverse':'row' }}>
                {m.role === 'ai' && (
                  <div style={{ width:32,height:32,borderRadius:10,background:t.gradPrimary,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                    <Icon name="sparkle" size={14} color="#fff" />
                  </div>
                )}
                <div className={m.role==='ai'?'chat-bubble-ai':'chat-bubble-user'}
                  style={{ maxWidth:'80%', fontSize:13.5, lineHeight:1.65, whiteSpace:'pre-line' }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:16, display:'flex', gap:8 }}>
            <input className="input" placeholder="Ask your AI coach anything…"
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key==='Enter' && send()} style={{ flex:1 }} />
            <button className="btn-primary" style={{ padding:'10px 14px' }} onClick={send}>
              <Icon name="send" size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Side cards */}
      <div style={{ display:'flex', flexDirection:'column', gap:14, overflowY:'auto' }}>
        {sideCards.map((card, i) => (
          <div key={i} className="card" style={{ padding:18,
            ...(i===0 ? { background: isDark?`linear-gradient(135deg,${t.accent}18,${t.accentBlue}08)`:`linear-gradient(135deg,${t.accent}07,${t.accentBlue}04)`, borderColor:`${t.accent}30` } : {}) }}>
            <div className="font-display" style={{ fontWeight:700, fontSize:14, color:t.text, marginBottom:12 }}>{card.title}</div>
            {card.content}
          </div>
        ))}

        <div className="card" style={{ padding:18 }}>
          <div className="font-display" style={{ fontWeight:700, fontSize:14, color:t.text, marginBottom:12 }}>💡 AI Insights</div>
          {[
            { icon:'🎯', text:`You complete more tasks before noon. Schedule hard work in the morning.` },
            { icon:'📈', text:`Life Score ${lifeScore >= 75 ? 'is strong! Maintain this momentum.' : 'can improve — focus on habits and tasks.'}` },
            { icon:'⚡', text:`${topHabitStreak}-day streak shows great consistency. Keep it up!` },
          ].map((ins,i) => (
            <div key={i} style={{ display:'flex', gap:10, marginBottom:12, padding:'10px 12px',
              background:isDark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.03)', borderRadius:10 }}>
              <span style={{ fontSize:16 }}>{ins.icon}</span>
              <span style={{ fontSize:12.5, color:t.textMuted, lineHeight:1.5 }}>{ins.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AIPage
