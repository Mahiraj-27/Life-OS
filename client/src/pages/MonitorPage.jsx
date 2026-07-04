// src/pages/MonitorPage.jsx — fully dynamic
import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import BaseModal from '../modals/BaseModal';

const STATUS_META = {
  'on-track': { color: t => t.accentEmerald, label: 'On Track ✓'        },
  'warning':  { color: () => '#f59e0b',       label: 'Below Target ⚠'   },
  'exceeded': { color: () => '#ef4444',       label: 'Limit Exceeded ✗' },
};

// ── Set Target Modal ──────────────────────────────────────────────
const SetTargetModal = ({ open, onClose, target, onSave, t, isDark }) => {
  const [form, setForm] = useState({ target: target?.target ?? 0, done: target?.done ?? 0 });
  if (!target) return null;

  return (
    <BaseModal open={open} onClose={onClose} title={`Edit: ${target.label}`} t={t} isDark={isDark} width={400}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display:'block', fontSize:12, fontWeight:600, color:t.textMuted, marginBottom:6, letterSpacing:'.04em' }}>
            DAILY TARGET ({target.unit})
          </label>
          <input className="input" type="number" min="0" step="0.5"
            value={form.target} onChange={e => setForm(p => ({ ...p, target: parseFloat(e.target.value)||0 }))} />
        </div>
        <div>
          <label style={{ display:'block', fontSize:12, fontWeight:600, color:t.textMuted, marginBottom:6, letterSpacing:'.04em' }}>
            COMPLETED TODAY ({target.unit})
          </label>
          <input className="input" type="number" min="0" step="0.5"
            value={form.done} onChange={e => setForm(p => ({ ...p, done: parseFloat(e.target.value)||0 }))} />
        </div>
        <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding:'10px 20px', fontSize:13 }}>Cancel</button>
          <button className="btn-primary" onClick={() => { onSave(form); onClose(); }} style={{ padding:'10px 24px', fontSize:13 }}>
            Save
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

// ── Monitor Card ──────────────────────────────────────────────────
const MonitorCard = ({ m, t, isDark, onEdit }) => {
  const color     = m.fixedColor ?? t[m.colorKey] ?? t.accent;
  const status    = m.status || 'on-track';
  const sc        = STATUS_META[status].color(t);
  const pct       = Math.min((m.done / (m.target||1)) * 100, 100);
  const remaining = Math.max(m.target - m.done, 0);
  const isExceeded = status === 'exceeded';

  return (
    <div className="card" style={{ padding:18, borderColor: isExceeded ? '#ef444430' : status==='warning' ? '#f59e0b30' : undefined }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:20 }}>{m.icon}</span>
          <span style={{ fontWeight:600, fontSize:14, color:t.text }}>{m.label}</span>
        </div>
        <div style={{ display:'flex', gap:6, alignItems:'center' }}>
          <span className="badge" style={{ background:`${sc}18`, color:sc, fontSize:10 }}>
            {STATUS_META[status].label}
          </span>
          <button onClick={onEdit} style={{ background:'none', border:'none', cursor:'pointer', color:t.textMuted, fontSize:12 }}>✏️</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginBottom:12 }}>
        {[
          { label:'Target',    value:`${m.target}${m.unit}`,             highlight:false },
          { label:'Done',      value:`${m.done}${m.unit}`,               highlight:true  },
          { label:'Remaining', value:`${remaining.toFixed(1)}${m.unit}`, highlight:false },
        ].map((info,j) => (
          <div key={j} style={{ background:isDark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.03)', borderRadius:8, padding:'8px 10px', textAlign:'center' }}>
            <div className="font-display" style={{ fontSize:14, fontWeight:800, color:info.highlight?color:t.text }}>{info.value}</div>
            <div style={{ fontSize:10, color:t.textMuted, marginTop:2 }}>{info.label}</div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:t.textMuted, marginBottom:4 }}>
          <span>{Math.round(pct)}% complete</span>
          {isExceeded && <span style={{ color:'#ef4444' }}>+{(m.done-m.target).toFixed(1)}{m.unit} over</span>}
        </div>
        <div className="progress-bar" style={{ height:7 }}>
          <div className="progress-fill" style={{ width:`${pct}%`, background:sc, boxShadow:`0 0 8px ${sc}50`, transition:'width .5s ease' }}/>
        </div>
      </div>
    </div>
  );
};

// ── Page ──────────────────────────────────────────────────────────
const MonitorPage = ({ t, isDark, navigate }) => {
  const { state, actions } = useApp();
  const monitors = state.monitorTargets;
  const [editing, setEditing] = useState(null);

  // Dynamic alerts from exceeded monitors
  const alerts = monitors.filter(m => m.status === 'exceeded' || m.status === 'warning');

  // Daily missions derived from monitor progress
  const missions = monitors.map(m => ({
    title:   `${m.icon} Complete ${m.target}${m.unit} ${m.label}`,
    reward:  `+${Math.round(m.target * 10)} XP`,
    pct:     Math.min(Math.round((m.done / (m.target||1)) * 100), 100),
    color:   m.fixedColor ?? t[m.colorKey] ?? t.accent,
  }));

  const totalXP = monitors.reduce((s,m) => s + Math.round((m.done/(m.target||1))*m.target*10), 0);

  return (
    <div style={{ padding:24 }} className="animate-fade-in">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
        <div>
          <h2 className="font-display" style={{ fontSize:22, fontWeight:800, color:t.text }}>Smart Monitor</h2>
          <p style={{ color:t.textMuted, fontSize:14 }}>Real-time tracking — click ✏️ on any card to edit targets</p>
        </div>
      </div>

      {/* Monitor grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:20 }}>
        {monitors.map(m => (
          <MonitorCard key={m.id} m={m} t={t} isDark={isDark} onEdit={() => setEditing(m)} />
        ))}
      </div>

      {/* Dynamic alerts */}
      {alerts.length > 0 && (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:20 }}>
          {alerts.map(m => {
            const isOver = m.status === 'exceeded';
            const bc     = isOver ? '#ef444430' : '#f59e0b30';
            const bg     = isOver ? (isDark?'rgba(239,68,68,0.05)':'rgba(239,68,68,0.03)')
                                  : (isDark?'rgba(245,158,11,0.05)':'rgba(245,158,11,0.03)');
            const icon   = isOver ? '🚨' : '⚠️';
            const title  = isOver ? `${m.label} Exceeded!` : `${m.label} Needs Attention`;
            const msg    = isOver
              ? `You've exceeded your ${m.label} limit by ${(m.done - m.target).toFixed(1)}${m.unit}.`
              : `Only ${(m.done / m.target * 100).toFixed(0)}% done. ${(m.target - m.done).toFixed(1)}${m.unit} remaining.`;
            return (
              <div key={m.id} className="card" style={{ padding:18, borderColor:bc, background:bg }}>
                <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                  <span style={{ fontSize:20 }}>{icon}</span>
                  <div>
                    <div className="font-display" style={{ fontWeight:700, fontSize:14, color:isOver?'#ef4444':'#f59e0b', marginBottom:4 }}>{title}</div>
                    <div style={{ fontSize:13, color:t.textMuted, lineHeight:1.5 }}>{msg}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Daily missions */}
      <div className="card" style={{ padding:20 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <div>
            <div className="section-title">Daily Missions</div>
            <div className="section-subtitle">Progress auto-calculated from your targets</div>
          </div>
          <span className="badge" style={{ background:`${t.accent}18`, color:t.accent }}>
            {totalXP} XP earned today
          </span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
          {missions.map((m,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:14,
              background:isDark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.03)',
              borderRadius:12, border:`1px solid ${t.border}` }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:13, color:t.text, marginBottom:6 }}>{m.title}</div>
                <div className="progress-bar" style={{ height:5, marginBottom:4 }}>
                  <div className="progress-fill" style={{ width:`${m.pct}%`, background:m.color, transition:'width .5s ease' }}/>
                </div>
                <div style={{ fontSize:11, color:t.textMuted }}>{m.pct}% complete</div>
              </div>
              <span className="badge" style={{ background:`${m.color}18`, color:m.color, whiteSpace:'nowrap' }}>{m.reward}</span>
            </div>
          ))}
        </div>
      </div>

      <SetTargetModal open={Boolean(editing)} onClose={() => setEditing(null)} target={editing}
        onSave={(form) => actions.updateMonitorTarget(editing.id, form)} t={t} isDark={isDark} />
    </div>
  );
};

export default MonitorPage;
