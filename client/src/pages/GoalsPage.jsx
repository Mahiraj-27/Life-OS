// src/pages/GoalsPage.jsx — fully dynamic
import { useApp } from '../contexts/AppContext';
import { RingChart } from '../components/Charts';
import GoalModal from '../modals/GoalModal';
import { ConfirmDialog, EmptyState } from '../components/ui/States';
import { useModal } from '../hooks/useModal';
import { useConfirm } from '../hooks/useConfirm';
import Icon from '../components/Icon';

const GoalsPage = ({ t, isDark, navigate }) => {
  const { state, actions, placementScore } = useApp();
  const { goals, milestones, skills } = state;

  const modal   = useModal(null);
  const confirm = useConfirm();

  const handleSave = (form) => {
    if (form.id) actions.editGoal(form.id, form);
    else         actions.addGoal(form);
  };

  return (
    <div style={{ padding: 24 }} className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: t.text }}>Goals & Career</h2>
        <button className="btn-primary"
          style={{ fontSize: 12, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 6 }}
          onClick={() => modal.openModal(null)}>
          <Icon name="plus" size={12} />New Goal
        </button>
      </div>

      {/* Placement Readiness */}
      <div className="card" style={{ padding: 24, marginBottom: 20,
        background: isDark ? `linear-gradient(135deg,${t.accent}15,${t.accentBlue}08)` : `linear-gradient(135deg,${t.accent}06,${t.accentBlue}04)`,
        borderColor: `${t.accent}30` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div className="section-title" style={{ fontSize: 18 }}>Placement Readiness</div>
            <div className="section-subtitle">Average across all goal progress</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="font-display" style={{ fontWeight: 900, fontSize: 36, color: t.accentEmerald }}>{placementScore}%</div>
            <div style={{ fontSize: 13, color: t.textMuted, lineHeight: 1.4 }}>Overall<br/>Score</div>
          </div>
        </div>

        {goals.length === 0 ? (
          <div style={{ textAlign: 'center', color: t.textMuted, fontSize: 13, padding: '20px 0' }}>
            No goals yet — create one to see placement readiness.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(goals.length, 4)}, 1fr)`, gap: 16 }}>
            {goals.map(g => {
              const color = g.fixedColor ?? t[g.colorKey] ?? t.accent;
              return (
                <div key={g.id} style={{ textAlign: 'center', position: 'relative' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{g.icon}</div>
                  <RingChart value={g.progress} size={80} stroke={7} color={color} />
                  <div style={{ fontWeight: 600, fontSize: 13, color: t.text, marginTop: 8 }}>{g.title}</div>
                  {/* Edit / Delete */}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 6 }}>
                    <button onClick={() => modal.openModal(g)} className="btn-ghost"
                      style={{ padding: '2px 8px', border: 'none', fontSize: 10 }}>Edit</button>
                    <button onClick={() => confirm.confirm(() => actions.removeGoal(g.id))}
                      style={{ padding: '2px 8px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 10 }}>Del</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Milestones */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-title" style={{ marginBottom: 4 }}>Career Milestones</div>
          <div className="section-subtitle" style={{ marginBottom: 16 }}>Click to toggle completion</div>

          <div style={{ position: 'relative', paddingLeft: 24 }}>
            <div style={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 2,
              background: `linear-gradient(${t.accentEmerald},${t.accent}40)`, borderRadius: 999 }} />
            {milestones.map(m => (
              <div key={m.id} style={{ position: 'relative', marginBottom: 20, cursor: 'pointer' }}
                onClick={() => actions.toggleMilestone(m.id)}>
                <div style={{ position: 'absolute', left: -21, top: 2, width: 14, height: 14, borderRadius: '50%',
                  background: m.done ? t.accentEmerald : t.border, border: `2px solid ${m.done ? t.accentEmerald : t.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: m.done ? `0 0 8px ${t.accentEmerald}60` : 'none', transition: 'all .3s' }}>
                  {m.done && <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff' }} />}
                </div>
                <div style={{ fontWeight: 500, fontSize: 13, color: m.done ? t.text : t.textMuted }}>{m.title}</div>
                <div className="font-mono" style={{ fontSize: 11, color: m.done ? t.accentEmerald : t.textDim, marginTop: 2 }}>
                  {m.done ? '✓ ' : ''}{m.targetDate}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-title" style={{ marginBottom: 4 }}>Skill Progress</div>
          <div className="section-subtitle" style={{ marginBottom: 16 }}>Technical skills breakdown</div>
          {skills.map(s => {
            const color = s.fixedColor ?? t[s.colorKey] ?? t.accent;
            return (
              <div key={s.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 13, color: t.text }}>{s.name}</span>
                  <span className="font-display" style={{ fontSize: 12, fontWeight: 600, color }}>{s.progress}%</span>
                </div>
                <div className="progress-bar" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${s.progress}%`, background: color,
                    boxShadow: `0 0 6px ${color}50`, transition: 'width .5s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <GoalModal open={modal.open} onClose={modal.closeModal} onSave={handleSave}
        initial={modal.data} t={t} isDark={isDark} />
      <ConfirmDialog open={confirm.isOpen} title="Delete goal?"
        message="Progress data will be lost." danger
        onConfirm={confirm.onConfirm} onCancel={confirm.onCancel} t={t} isDark={isDark} />
    </div>
  );
};

export default GoalsPage;
