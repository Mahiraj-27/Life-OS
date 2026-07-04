// src/modals/ExpenseModal.jsx
import { useState, useEffect } from 'react';
import BaseModal from './BaseModal';
import { todayISO } from '../utils/index';

const CATEGORIES = ['Food','Transport','Books/Course','Entertainment','Health','Clothing','Utilities','Income','Other'];

const ExpenseModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { title: '', amount: '', category: 'Food', type: 'expense', date: todayISO(), note: '' };
  const [form, setForm]     = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(initial ? { ...blank, ...initial, amount: String(initial.amount ?? '') } : blank);
  }, [initial, open]);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim() || !form.amount) return;
    setSaving(true);
    try { await onSave({ ...form, amount: parseFloat(form.amount) }); onClose(); }
    finally { setSaving(false); }
  };

  const L = { display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Transaction' : 'Add Transaction'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        <div style={{ display: 'flex', gap: 8 }}>
          {['expense','income'].map(tp => (
            <button key={tp} onClick={() => set('type', tp)} style={{
              flex: 1, padding: '9px', borderRadius: 10, cursor: 'pointer',
              border: `1.5px solid ${form.type === tp ? (tp==='expense'?'#ef4444':t.accentEmerald) : t.border}`,
              background: form.type === tp ? (tp==='expense'?'#ef444418':`${t.accentEmerald}18`) : 'transparent',
              color: form.type === tp ? (tp==='expense'?'#ef4444':t.accentEmerald) : t.textMuted,
              fontWeight: 600, fontSize: 13, transition: 'all .15s',
            }}>{tp === 'expense' ? '💸 Expense' : '💰 Income'}</button>
          ))}
        </div>

        <div>
          <label style={L}>DESCRIPTION *</label>
          <input className="input" value={form.title} placeholder="What was this for?"
            onChange={e => set('title', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={L}>AMOUNT (₹) *</label>
            <input className="input" type="number" min="0" value={form.amount}
              placeholder="0" onChange={e => set('amount', e.target.value)} />
          </div>
          <div>
            <label style={L}>DATE</label>
            <input className="input" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
          </div>
        </div>

        <div>
          <label style={L}>CATEGORY</label>
          <select className="input" value={form.category} onChange={e => set('category', e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label style={L}>NOTE (optional)</label>
          <input className="input" value={form.note} placeholder="Any context…"
            onChange={e => set('note', e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}
            disabled={!form.title.trim() || !form.amount || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: (!form.title.trim() || !form.amount) ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

export default ExpenseModal;
