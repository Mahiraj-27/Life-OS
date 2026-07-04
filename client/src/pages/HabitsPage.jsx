// src/pages/HabitsPage.jsx — fully dynamic, connected to AppContext
import { useState } from 'react';
import Icon from '../components/Icon';
import BaseModal from '../modals/BaseModal';
import { useApp } from '../contexts/AppContext';
import { ConfirmDialog, EmptyState } from '../components/ui/States';
import { useModal } from '../hooks/useModal';
import { useConfirm } from '../hooks/useConfirm';

const COLOR_KEYS = ['accent','accentBlue','accentEmerald','accentPink'];
const intensityAlpha = ['rgba(255,255,255,0.04)', '30', '60', '95'];

// ── Add/Edit Habit Modal ──────────────────────────────────────────
const HabitModal = ({ open, onClose, onSave, initial, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { name: '', colorKey: 'accent' };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);

  // Sync form when initial changes
  useState(() => { setForm(initial ? { ...blank, ...initial } : blank); });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const syncForm = () => setForm(initial ? { ...blank, ...initial } : blank);
  // call sync when open changes
  if (!open && form !== blank) { /* noop */ }

  const handleOpen = () => syncForm();

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try { await onSave(form); onClose(); }
    finally { setSaving(false); }
  };

  const L = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Habit' : 'New Habit'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={L}>HABIT NAME *</label>
          <input className="input" value={form.name} placeholder="e.g. Code Daily"
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
        </div>
        <div>
          <label style={L}>COLOR</label>
          <div style={{ display: 'flex', gap: 10 }}>
            {COLOR_KEYS.map(ck => (
              <div key={ck} onClick={() => setForm(p => ({ ...p, colorKey: ck }))}
                style={{ width: 30, height: 30, borderRadius: '50%', background: t[ck], cursor: 'pointer',
                  border: `2.5px solid ${form.colorKey === ck ? t[ck] : 'transparent'}`,
                  outline: form.colorKey === ck ? `3px solid ${t[ck]}40` : 'none', transition: 'all .15s' }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}
            disabled={!form.name.trim() || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: !form.name.trim() ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save' : 'Add Habit'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

// ── Main Page ─────────────────────────────────────────────────────
const HabitsPage = ({ t, isDark, navigate }) => {
  const { state, actions } = useApp();
  const { habits } = state;
  const modal   = useModal(null);
  const confirm = useConfirm();

  const heatColor = t.accentEmerald;

  // Build 35-day heatmap from all habits' combined history
  const heatmap = Array.from({ length: 35 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (34 - i));
    const iso   = d.toISOString().slice(0, 10);
    const count = habits.filter(h => h.history?.includes(iso)).length;
    const total = habits.length || 1;
    const ratio = count / total;
    return ratio > 0.7 ? 3 : ratio > 0.4 ? 2 : ratio > 0 ? 1 : 0;
  });

  const handleSave = (form) => {
    if (modal.data?.id) actions.editTask?.(modal.data.id, form); // reuse pattern
    else actions.addHabit(form);
  };

  return (
    <div style={{ padding: 24 }} className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: t.text }}>Habit Tracker</h2>
        <button className="btn-primary"
          style={{ fontSize: 12, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 6 }}
          onClick={() => modal.openModal(null)}>
          <Icon name="plus" size={12} />New Habit
        </button>
      </div>

      {habits.length === 0 ? (
        <EmptyState icon="🔥" title="No habits yet"
          subtitle="Build streaks and track your daily routines."
          action={{ label: '+ Add First Habit', onClick: () => modal.openModal(null) }}
          t={t} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
          {habits.map(h => {
            const color = h.fixedColor ?? t[h.colorKey] ?? t.accent;
            return (
              <div key={h.id} className="card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="fire" size={18} color={color} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: t.text }}>{h.name}</div>
                    <div style={{ fontSize: 11, color: t.textMuted }}>Best: {h.bestStreak} days</div>
                  </div>

                  {/* Toggle done */}
                  <div onClick={() => actions.toggleHabit(h.id)}
                    style={{ marginLeft: 'auto', width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
                      border: `2.5px solid ${h.completedToday ? color : t.border}`,
                      background: h.completedToday ? `${color}20` : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s' }}>
                    {h.completedToday && (
                      <svg viewBox="0 0 12 12" style={{ width: 10 }}>
                        <polyline points="2,6 5,9 10,3" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>

                  {/* Delete */}
                  <button onClick={() => confirm.confirm(() => actions.removeHabit(h.id))}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textDim, fontSize: 16, lineHeight: 1 }}>
                    ×
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span className="font-display" style={{ fontWeight: 800, fontSize: 28, color }}>
                    {h.currentStreak}<span style={{ fontSize: 13, fontWeight: 500, color: t.textMuted }}>d</span>
                  </span>
                  <span className="badge" style={{ background: `${color}15`, color }}>
                    {h.completionPct}%
                  </span>
                </div>

                <div className="progress-bar" style={{ height: 5 }}>
                  <div className="progress-fill" style={{ width: `${h.completionPct}%`, background: color, boxShadow: `0 0 6px ${color}60`, transition: 'width .5s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Heatmap */}
      <div className="card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div className="section-title">Activity Heatmap</div>
            <div className="section-subtitle">Last 35 days — combined habit completion</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, color: t.textMuted }}>Less</span>
            {[0,1,2,3].map(lv => (
              <div key={lv} style={{ width: 14, height: 14, borderRadius: 4,
                background: lv === 0 ? intensityAlpha[0] : `${heatColor}${intensityAlpha[lv]}` }} />
            ))}
            <span style={{ fontSize: 11, color: t.textMuted }}>More</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(35, 1fr)', gap: 4 }}>
          {heatmap.map((level, i) => (
            <div key={i} title={['None','Low','Med','High'][level]}
              style={{ aspectRatio: '1', borderRadius: 4, cursor: 'pointer', transition: 'transform .15s',
                background: level === 0 ? intensityAlpha[0] : `${heatColor}${intensityAlpha[level]}` }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.2)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')} />
          ))}
        </div>
      </div>

      <HabitModal open={modal.open} onClose={modal.closeModal}
        onSave={handleSave} initial={modal.data} t={t} isDark={isDark} />
      <ConfirmDialog open={confirm.isOpen} title="Delete habit?"
        message="Streak data will be lost." danger
        onConfirm={confirm.onConfirm} onCancel={confirm.onCancel} t={t} isDark={isDark} />
    </div>
  );
};

export default HabitsPage;
