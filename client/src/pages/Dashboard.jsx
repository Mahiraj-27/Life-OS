import { useApp } from '../contexts/AppContext'
import { SparkLine, BarChart } from '../components/Charts'
import Icon from '../components/Icon'
import TaskModal from '../modals/TaskModal'
import NoteModal from '../modals/NoteModal'
import ExpenseModal from '../modals/ExpenseModal'
import { useModal } from '../hooks/useModal'
import { fmtINR, relativeDate, todayISO } from '../utils/index'

const PRIORITY_COLORS = { high:'#ef4444', med:'#f59e0b', low:'#10b981' }
const WEEK_DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']

const Dashboard = ({ t, isDark, navigate }) => {
  const { state, dashboardStats, weeklyExpenseData, actions } = useApp()
  const {
    lifeScore, tasksCompleted, tasksTotal,
    studyHoursToday, studyHoursTarget, topHabitStreak,
    monthlySpend, monthlyIncome,
    productivityPct, learningPct, healthPct, financePct,
    taskHistory, studyHistory, habitHistory, spendHistory,
  } = dashboardStats

  // Quick-action modals directly on Dashboard
  const taskModal    = useModal(null)
  const noteModal    = useModal(null)
  const expenseModal = useModal(null)

  const today = todayISO()
  const todayTasks = state.tasks.filter(t2 => t2.dueDate === today).slice(0, 5)
  const expColors  = [t.accent,t.accentBlue,t.accentEmerald,t.accent,t.accentPink,t.accentBlue,t.accentEmerald]

  const hour  = new Date().getHours()
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const topMetrics = [
    { label:'Tasks Done',     value:`${tasksCompleted}/${tasksTotal}`, sub:'due today',              icon:'tasks',    color:t.accent,        data:taskHistory   },
    { label:'Study Hours',    value:`${studyHoursToday}h`,             sub:`${studyHoursTarget}h target`, icon:'study', color:t.accentBlue,    data:studyHistory  },
    { label:'Habit Streak',   value:`${topHabitStreak}🔥`,             sub:'current best',           icon:'habits',   color:'#f59e0b',       data:habitHistory  },
    { label:'Monthly Budget', value:fmtINR(monthlySpend),              sub:`${fmtINR(monthlyIncome)} income`, icon:'expenses', color:t.accentEmerald, data:spendHistory },
  ]

  const lifeSegments = [
    { label:'Productivity', val:productivityPct, color:t.accent        },
    { label:'Health',       val:healthPct,       color:t.accentEmerald },
    { label:'Learning',     val:learningPct,     color:t.accentBlue    },
    { label:'Finance',      val:financePct,      color:'#f59e0b'       },
  ]

  // Quick-action button config
  const quickActions = [
    { label:'+ Add Task',    primary:true,  onClick:() => taskModal.openModal(null)    },
    { label:'+ Add Note',    primary:false, onClick:() => noteModal.openModal(null)    },
    { label:'+ Add Expense', primary:false, onClick:() => expenseModal.openModal(null) },
    { label:'+ Start Study', primary:false, onClick:() => navigate('Study')            },
  ]

  return (
    <div className="animate-fade-in" style={{ padding:24, display:'grid', gap:20, gridTemplateColumns:'repeat(12,1fr)' }}>

      {/* Greeting */}
      <div style={{ gridColumn:'1 / -1', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div>
          <h2 className="font-display" style={{ fontSize:24, fontWeight:800, color:t.text, letterSpacing:'-.03em' }}>
            {greet}, {state.user.name.split(' ')[0]} 👋
          </h2>
          <p style={{ color:t.textMuted, fontSize:14, marginTop:4 }}>
            {new Date().toLocaleDateString('en-IN',{ weekday:'long', month:'long', day:'numeric', year:'numeric' })}
            {tasksTotal > 0 && ` · ${tasksTotal - tasksCompleted} tasks pending today`}
          </p>
        </div>
        <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
          {quickActions.map((btn) => (
            <button key={btn.label}
              className={btn.primary ? 'btn-primary' : 'btn-ghost'}
              style={{ fontSize:12.5, padding:'8px 14px' }}
              onClick={btn.onClick}>
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metric cards */}
      {topMetrics.map((m, i) => (
        <div key={i} className="card animate-fade-in"
          style={{ gridColumn:'span 3', padding:'18px 20px', animationDelay:`${i*0.08}s`, cursor:'pointer' }}
          onClick={() => navigate(['Tasks','Study','Habits','Expenses'][i])}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
            <div style={{ width:36,height:36,borderRadius:10,background:`${m.color}20`,display:'flex',alignItems:'center',justifyContent:'center' }}>
              <Icon name={m.icon} size={17} color={m.color} />
            </div>
            <span className="tag" style={{ background:`${m.color}15`, color:m.color }}>↑ Live</span>
          </div>
          <div className="metric-value" style={{ color:m.color }}>{m.value}</div>
          <div className="metric-label">{m.label}</div>
          <div style={{ fontSize:11, color:t.textDim, marginBottom:10 }}>{m.sub}</div>
          <SparkLine data={m.data} color={m.color} height={36} />
        </div>
      ))}

      {/* Life Score */}
      <div className="card" style={{
        gridColumn:'span 4', padding:20,
        background: isDark ? `linear-gradient(135deg,${t.accent}22,${t.accentBlue}11)` : `linear-gradient(135deg,${t.accent}06,${t.accentBlue}04)`,
        borderColor:`${t.accent}30`,
      }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <div>
            <div className="section-title">Life Score</div>
            <div className="section-subtitle">Calculated from all activity</div>
          </div>
          <Icon name="sparkle" size={20} color={t.accent} />
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:24 }}>
          <div className="ring-container" style={{ width:100,height:100,flexShrink:0 }}>
            <svg viewBox="0 0 120 120" style={{ width:100,height:100,transform:'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10"/>
              <circle cx="60" cy="60" r="46" fill="none" stroke={t.accentEmerald} strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${2*Math.PI*46}`}
                strokeDashoffset={`${2*Math.PI*46*(1-lifeScore/100)}`}
                className="life-score-ring"
                style={{ transition:'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div style={{ position:'absolute', textAlign:'center' }}>
              <div className="font-display" style={{ fontWeight:900,fontSize:26,color:t.accentEmerald }}>{lifeScore}</div>
              <div style={{ fontSize:10,color:t.textMuted }}>/ 100</div>
            </div>
          </div>
          <div style={{ flex:1 }}>
            {lifeSegments.map((s,i) => (
              <div key={i} style={{ marginBottom:10 }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:t.textMuted, marginBottom:4 }}>
                  <span>{s.label}</span>
                  <span style={{ color:s.color,fontWeight:600 }}>{s.val}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${s.val}%`,background:s.color,transition:'width 1s ease' }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="card" style={{ gridColumn:'span 5', padding:20 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <div>
            <div className="section-title">Today's Tasks</div>
            <div className="section-subtitle">{tasksCompleted} of {tasksTotal} completed</div>
          </div>
          <button className="btn-primary" style={{ fontSize:11, padding:'6px 12px' }}
            onClick={() => taskModal.openModal(null)}>+ Add</button>
        </div>

        {todayTasks.length === 0 ? (
          <div style={{ textAlign:'center', padding:'24px 0', color:t.textMuted, fontSize:13 }}>
            <div style={{ fontSize:32,marginBottom:8 }}>🎉</div>
            No tasks due today!<br/>
            <button onClick={() => taskModal.openModal(null)} style={{ marginTop:10,background:'none',border:'none',color:t.accent,cursor:'pointer',fontSize:13 }}>+ Add a task</button>
          </div>
        ) : todayTasks.map((task, i) => (
          <div key={task.id}
            style={{ display:'flex',alignItems:'center',gap:10,padding:'9px 0', borderBottom: i < todayTasks.length-1 ? `1px solid ${t.border}30`:'none' }}>
            {/* Checkbox */}
            <div onClick={() => actions.toggleTask(task.id)}
              style={{ width:18,height:18,borderRadius:'50%',flexShrink:0,cursor:'pointer',
                border:`2px solid ${task.done ? t.accentEmerald : t.border}`,
                background:task.done ? t.accentEmerald : 'transparent',
                display:'flex',alignItems:'center',justifyContent:'center',transition:'all .2s' }}>
              {task.done && <svg viewBox="0 0 12 12" style={{ width:10 }}><polyline points="2,6 5,9 10,3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>}
            </div>
            <span style={{ flex:1,fontSize:13,color:task.done?t.textMuted:t.text,textDecoration:task.done?'line-through':'none' }}>
              {task.title}
            </span>
            <span className="badge" style={{ background:`${PRIORITY_COLORS[task.priority]}18`,color:PRIORITY_COLORS[task.priority] }}>
              {task.priority}
            </span>
            <span style={{ fontSize:11,color:t.textMuted,fontFamily:'JetBrains Mono' }}>
              {relativeDate(task.dueDate)}
            </span>
          </div>
        ))}

        <button onClick={() => navigate('Tasks')}
          style={{ marginTop:12,width:'100%',background:'none',border:`1px dashed ${t.border}`,borderRadius:8,padding:'8px',color:t.textMuted,cursor:'pointer',fontSize:12,transition:'all .2s' }}
          onMouseEnter={e => { e.target.style.borderColor=t.accent; e.target.style.color=t.accent }}
          onMouseLeave={e => { e.target.style.borderColor=t.border; e.target.style.color=t.textMuted }}>
          View all tasks →
        </button>
      </div>

      {/* Habit Streaks */}
      <div className="card" style={{ gridColumn:'span 3', padding:20 }}>
        <div className="section-title" style={{ marginBottom:4 }}>Habit Streaks</div>
        <div className="section-subtitle" style={{ marginBottom:16 }}>Click to toggle today</div>

        {state.habits.slice(0,4).map(h => {
          const hc = h.fixedColor ?? t[h.colorKey] ?? t.accent
          return (
            <div key={h.id} style={{ display:'flex',alignItems:'center',gap:10,marginBottom:14 }}>
              <div style={{ width:8,height:8,borderRadius:'50%',background:hc,boxShadow:`0 0 6px ${hc}` }}/>
              <span style={{ flex:1,fontSize:13,color:t.text,fontWeight:500 }}>{h.name}</span>
              <div onClick={() => actions.toggleHabit(h.id)}
                style={{ width:24,height:24,borderRadius:'50%',cursor:'pointer',
                  border:`2.5px solid ${h.completedToday?hc:t.border}`,
                  background:h.completedToday?`${hc}20`:'transparent',
                  display:'flex',alignItems:'center',justifyContent:'center',transition:'all .2s' }}>
                {h.completedToday && <div style={{ width:8,height:8,borderRadius:'50%',background:hc }}/>}
              </div>
              <span className="font-display" style={{ fontSize:12,fontWeight:700,color:hc }}>{h.currentStreak}d</span>
            </div>
          )
        })}

        {topHabitStreak > 0 && (
          <div style={{ marginTop:8,padding:12,background:isDark?'rgba(16,185,129,0.08)':'rgba(5,150,105,0.06)',
            borderRadius:10,border:`1px solid ${t.accentEmerald}25`,textAlign:'center' }}>
            <div className="font-display" style={{ fontWeight:800,fontSize:15,color:t.accentEmerald }}>
              {topHabitStreak}-Day Streak! 🔥
            </div>
            <div style={{ fontSize:11,color:t.textMuted,marginTop:2 }}>Keep the momentum going!</div>
          </div>
        )}
      </div>

      {/* Productivity Chart */}
      <div className="card" style={{ gridColumn:'span 6', padding:20 }}>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16 }}>
          <div><div className="section-title">Productivity Trend</div><div className="section-subtitle">Last 7 days</div></div>
          <span className="badge" style={{ background:`${t.accent}18`,color:t.accent }}>↑ Live</span>
        </div>
        <SparkLine data={taskHistory} color={t.accent} height={80} />
        <div style={{ display:'flex',justifyContent:'space-between',marginTop:8 }}>
          {WEEK_DAYS.map(d => <span key={d} style={{ fontSize:10,color:t.textDim,fontFamily:'DM Sans' }}>{d}</span>)}
        </div>
      </div>

      {/* Expense Chart */}
      <div className="card" style={{ gridColumn:'span 6', padding:20 }}>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16 }}>
          <div>
            <div className="section-title">Weekly Spending</div>
            <div className="section-subtitle">{fmtINR(weeklyExpenseData.reduce((s,d)=>s+d.value,0))} this week</div>
          </div>
          <button onClick={() => expenseModal.openModal(null)} className="btn-ghost"
            style={{ fontSize:11,padding:'5px 10px' }}>+ Add</button>
        </div>
        <BarChart data={weeklyExpenseData} colors={expColors} isDark={isDark} />
      </div>

      {/* Modals mounted on Dashboard */}
      <TaskModal
        open={taskModal.open}
        onClose={taskModal.closeModal}
        onSave={(form) => { actions.addTask(form); taskModal.closeModal() }}
        initial={taskModal.data}
        t={t} isDark={isDark}
      />
      <NoteModal
        open={noteModal.open}
        onClose={noteModal.closeModal}
        onSave={(form) => { actions.addNote(form); noteModal.closeModal() }}
        initial={noteModal.data}
        t={t} isDark={isDark}
      />
      <ExpenseModal
        open={expenseModal.open}
        onClose={expenseModal.closeModal}
        onSave={(form) => { actions.addExpense(form); expenseModal.closeModal() }}
        initial={expenseModal.data}
        t={t} isDark={isDark}
      />
    </div>
  )
}

export default Dashboard
