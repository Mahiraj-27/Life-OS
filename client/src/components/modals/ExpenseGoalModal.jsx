import { useState, useEffect } from 'react';
import BaseModal from './BaseModal';
import { todayISO } from '../../utils/index';

// ─── EXPENSE MODAL ────────────────────────────────────────────────
const EXP_CATEGORIES = ['Food','Transport','Books/Course','Entertainment','Health','Clothing','Utilities','Income','Other'];

export const ExpenseModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { title: '', amount: '', category: 'Food', type: 'expense', date: todayISO(), note: '' };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(initial ? { ...blank, ...initial, amount: String(initial.amount ?? '') } : blank); }, [initial, open]);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim() || !form.amount) return;
    setSaving(true);
    try { await onSave({ ...form, amount: parseFloat(form.amount) }); onClose(); }
    finally { setSaving(false); }
  };

  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Transaction' : 'Add Transaction'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Type toggle */}
        <div style={{ display: 'flex', gap: 8 }}>
          {['expense', 'income'].map((tp) => (
            <button key={tp} onClick={() => set('type', tp)}
              style={{
                flex: 1, padding: '9px', borderRadius: 10,
                border: `1.5px solid ${form.type === tp ? (tp === 'expense' ? '#ef4444' : t.accentEmerald) : t.border}`,
                background: form.type === tp ? (tp === 'expense' ? '#ef444418' : `${t.accentEmerald}18`) : 'transparent',
                color: form.type === tp ? (tp === 'expense' ? '#ef4444' : t.accentEmerald) : t.textMuted,
                cursor: 'pointer', fontWeight: 600, fontSize: 13, transition: 'all .15s',
              }}
            >{tp === 'expense' ? '💸 Expense' : '💰 Income'}</button>
          ))}
        </div>

        <div>
          <label style={labelStyle}>DESCRIPTION *</label>
          <input className="input" value={form.title} placeholder="What was this for?" onChange={(e) => set('title', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={labelStyle}>AMOUNT (₹) *</label>
            <input className="input" type="number" min="0" value={form.amount} placeholder="0"
              onChange={(e) => set('amount', e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>DATE</label>
            <input className="input" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>CATEGORY</label>
          <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
            {EXP_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label style={labelStyle}>NOTE (optional)</label>
          <input className="input" value={form.note} placeholder="Any extra context..." onChange={(e) => set('note', e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave} disabled={!form.title.trim() || !form.amount || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: (!form.title.trim() || !form.amount) ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

// ─── GOAL MODAL ───────────────────────────────────────────────────
const GOAL_CATEGORIES = ['DSA','Projects','Aptitude','Interview','Career','Health','Finance','Personal'];
const GOAL_ICONS      = ['🎯','🚀','🧮','🧠','📚','💪','💰','🏆','⚡','🌟'];
const COLOR_KEYS      = ['accent','accentBlue','accentEmerald','accentPink'];

export const GoalModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { title: '', category: 'DSA', progress: 0, colorKey: 'accent', icon: '🎯', targetDate: '', completed: false };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(initial ? { ...blank, ...initial } : blank); }, [initial, open]);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try { await onSave({ ...form, progress: parseInt(form.progress) || 0 }); onClose(); }
    finally { setSaving(false); }
  };

  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Goal' : 'New Goal'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>GOAL TITLE *</label>
          <input className="input" value={form.title} placeholder="What do you want to achieve?" onChange={(e) => set('title', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={labelStyle}>CATEGORY</label>
            <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
              {GOAL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>TARGET DATE</label>
            <input className="input" type="date" value={form.targetDate} onChange={(e) => set('targetDate', e.target.value)} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>PROGRESS: {form.progress}%</label>
          <input type="range" min="0" max="100" value={form.progress} onChange={(e) => set('progress', e.target.value)}
            style={{ width: '100%', accentColor: t.accent }} />
        </div>

        <div>
          <label style={labelStyle}>ICON</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {GOAL_ICONS.map((ic) => (
              <div key={ic} onClick={() => set('icon', ic)}
                style={{
                  width: 36, height: 36, borderRadius: 10, fontSize: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all .15s',
                  background: form.icon === ic ? `${t.accent}25` : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                  border: `1.5px solid ${form.icon === ic ? t.accent : 'transparent'}`,
                }}
              >{ic}</div>
            ))}
          </div>
        </div>

        <div>
          <label style={labelStyle}>COLOR</label>
          <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
            {COLOR_KEYS.map((ck) => (
              <div key={ck} onClick={() => set('colorKey', ck)}
                style={{
                  width: 28, height: 28, borderRadius: '50%', background: t[ck], cursor: 'pointer',
                  border: `2.5px solid ${form.colorKey === ck ? t[ck] : 'transparent'}`,
                  outline: form.colorKey === ck ? `3px solid ${t[ck]}40` : 'none',
                  transition: 'all .15s',
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave} disabled={!form.title.trim() || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: !form.title.trim() ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Goal'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};
