import { useState, useEffect } from 'react';
import BaseModal from './BaseModal';

const TAGS       = ['DSA', 'Dev', 'Study', 'Career', 'Personal', 'Other'];
const COLOR_KEYS = ['accent','accentBlue','accentEmerald','accentPink'];
const COLOR_LABELS = { accent: 'Purple', accentBlue: 'Blue', accentEmerald: 'Green', accentPink: 'Pink' };

/**
 * NoteModal — Create or Edit a Note.
 */
const NoteModal = ({ open, onClose, onSave, initial = null, t, isDark }) => {
  const isEdit = Boolean(initial?.id);
  const blank  = { title: '', content: '', tag: 'Study', colorKey: 'accent' };
  const [form, setForm]   = useState(blank);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(initial ? { ...blank, ...initial } : blank); }, [initial, open]);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try { await onSave(form); onClose(); }
    finally { setSaving(false); }
  };

  return (
    <BaseModal open={open} onClose={onClose} title={isEdit ? 'Edit Note' : 'New Note'} t={t} isDark={isDark}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' }}>
            NOTE TITLE *
          </label>
          <input className="input" value={form.title} placeholder="Give your note a title..."
            onChange={(e) => set('title', e.target.value)} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' }}>
            CONTENT
          </label>
          <textarea className="input" value={form.content} rows={6}
            placeholder="Write your notes here... supports markdown-style formatting"
            onChange={(e) => set('content', e.target.value)}
            style={{ resize: 'vertical', lineHeight: 1.7, fontFamily: 'DM Sans' }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' }}>
              TAG
            </label>
            <select className="input" value={form.tag} onChange={(e) => set('tag', e.target.value)}>
              {TAGS.map((tg) => <option key={tg}>{tg}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: t.textMuted, marginBottom: 6, letterSpacing: '.04em' }}>
              COLOR
            </label>
            <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
              {COLOR_KEYS.map((ck) => (
                <div key={ck} onClick={() => set('colorKey', ck)} title={COLOR_LABELS[ck]}
                  style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: t[ck],
                    cursor: 'pointer',
                    border: `2.5px solid ${form.colorKey === ck ? t[ck] : 'transparent'}`,
                    outline: form.colorKey === ck ? `3px solid ${t[ck]}40` : 'none',
                    transition: 'all .15s',
                    boxShadow: form.colorKey === ck ? `0 0 10px ${t[ck]}60` : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '10px 20px', fontSize: 13 }}>Cancel</button>
          <button className="btn-primary" onClick={handleSave} disabled={!form.title.trim() || saving}
            style={{ padding: '10px 24px', fontSize: 13, opacity: !form.title.trim() ? .5 : 1 }}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Note'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
};

export default NoteModal;
