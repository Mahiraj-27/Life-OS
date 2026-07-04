import { useState, useEffect } from 'react';
import BaseModal from './BaseModal';
import { todayISO } from '../../utils/index';

const PRIORITIES = ['high', 'med', 'low'];
const STATUSES   = ['Todo', 'In Progress', 'Done'];
const TAGS       = ['DSA', 'Dev', 'Study', 'Career', 'Personal', 'Other'];

const priorityColor = { high: '#ef4444', med: '#f59e0b', low: '#10b981' };

/**
 * TaskModal — Create or Edit a Task.
 *
 * Props:
 *   open      boolean
 *   onClose   () => void
 *   onSave    (data) => void
 *   initial   Task | null   (null = create mode)
 *   t, isDark
 */
const TaskModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);

  const blank = { title: '', description: '', priority: 'med', status: 'Todo', tag: 'DSA', dueDate: todayISO(), done: false };
  const [form, setForm] = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(initial ? { ...blank, ...initial } : blank);
  }, [initial, open]);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try { await onSave(form); onClose(); }
    finally { setSaving(false); }
  };

  const fieldStyle = {
    background: isDark ? '#0c0c14' : '#f7f7ff',
    border: `1px solid ${t.border}`, borderRadius: 10,
    padding: '10px 14px', color: t.text,
    fontFamily: 'DM Sans', fontSize: 13.5,
    outline: 'none', width: '100%', transition: 'border-color .2s',
  };
  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Task' : 'New Task'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Title */}
        <div>
          <label style={labelStyle}>TASK TITLE *</label>
          <input className="input" value={form.title} placeholder="What needs to be done?"
            onChange={(e) => set('title', e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>DESCRIPTION</label>
          <textarea className="input" value={form.description} rows={3}
            placeholder="Add details, links, or context..."
            onChange={(e) => set('description', e.target.value)}
            style={{ resize: 'vertical', lineHeight: 1.6 }}
          />
        </div>

        {/* Row: Priority + Tag */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={labelStyle}>PRIORITY</label>
            <div style={{ display: 'flex', gap: 6 }}>
              {PRIORITIES.map((p) => (
                <button key={p} onClick={() => set('priority', p)}
                  style={{
                    flex: 1, padding: '8px 0', borderRadius: 8, border: `1.5px solid ${form.priority === p ? priorityColor[p] : t.border}`,
                    background: form.priority === p ? `${priorityColor[p]}18` : 'transparent',
                    color: form.priority === p ? priorityColor[p] : t.textMuted,
                    cursor: 'pointer', fontSize: 12, fontWeight: 600, transition: 'all .15s',
                  }}
                >{p}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>TAG</label>
            <select className="input" value={form.tag} onChange={(e) => set('tag', e.target.value)}>
              {TAGS.map((tg) => <option key={tg}>{tg}</option>)}
            </select>
          </div>
        </div>

        {/* Row: Status + Due Date */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={labelStyle}>STATUS</label>
            <select className="input" value={form.status} onChange={(e) => set('status', e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>DUE DATE</label>
            <input className="input" type="date" value={form.dueDate} onChange={(e) => set('dueDate', e.target.value)} />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave} disabled={!form.title.trim() || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: !form.title.trim() ? .5 : 1 }}
          >
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

export default TaskModal;
