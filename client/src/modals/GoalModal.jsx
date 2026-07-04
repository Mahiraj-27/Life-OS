// src/modals/GoalModal.jsx
import { useState, useEffect } from 'react';
import BaseModal from './BaseModal';

const CATEGORIES = ['DSA','Projects','Aptitude','Interview','Career','Health','Finance','Personal'];
const ICONS      = ['🎯','🚀','🧮','🧠','📚','💪','💰','🏆','⚡','🌟'];
const COLOR_KEYS = ['accent','accentBlue','accentEmerald','accentPink'];

const GoalModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { title: '', category: 'DSA', progress: 0, colorKey: 'accent', icon: '🎯', targetDate: '', completed: false };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(initial ? { ...blank, ...initial } : blank); }, [initial, open]);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try { await onSave({ ...form, progress: parseInt(form.progress) || 0 }); onClose(); }
    finally { setSaving(false); }
  };

  const L = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Goal' : 'New Goal'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        <div>
          <label style={L}>GOAL TITLE *</label>
          <input className="input" value={form.title} placeholder="What do you want to achieve?"
            onChange={e => set('title', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={L}>CATEGORY</label>
            <select className="input" value={form.category} onChange={e => set('category', e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={L}>TARGET DATE</label>
            <input className="input" type="date" value={form.targetDate} onChange={e => set('targetDate', e.target.value)} />
          </div>
        </div>

        <div>
          <label style={L}>PROGRESS: {form.progress}%</label>
          <input type="range" min="0" max="100" step="1" value={form.progress}
            onChange={e => set('progress', Number(e.target.value))}
            style={{ width: '100%', accentColor: t.accent }} />
        </div>

        <div>
          <label style={L}>ICON</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {ICONS.map(ic => (
              <div key={ic} onClick={() => set('icon', ic)}
                style={{ width: 36, height: 36, borderRadius: 10, fontSize: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  background: form.icon === ic ? `${t.accent}25` : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                  border: `1.5px solid ${form.icon === ic ? t.accent : 'transparent'}`,
                  transition: 'all .15s' }}>{ic}</div>
            ))}
          </div>
        </div>

        <div>
          <label style={L}>COLOR</label>
          <div style={{ display: 'flex', gap: 10 }}>
            {COLOR_KEYS.map(ck => (
              <div key={ck} onClick={() => set('colorKey', ck)}
                style={{ width: 28, height: 28, borderRadius: '50%', background: t[ck], cursor: 'pointer',
                  border: `2.5px solid ${form.colorKey === ck ? t[ck] : 'transparent'}`,
                  outline: form.colorKey === ck ? `3px solid ${t[ck]}40` : 'none',
                  transition: 'all .15s' }} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}
            disabled={!form.title.trim() || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: !form.title.trim() ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Goal'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

export default GoalModal;
