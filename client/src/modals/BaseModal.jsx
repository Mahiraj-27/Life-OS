import { useEffect } from 'react';
import Icon from '../components/Icon';

/**
 * BaseModal — reusable overlay wrapper.
 * Closes on Escape key or backdrop click.
 *
 * Props:
 *   open      boolean
 *   onClose   () => void
 *   title     string
 *   width     number (default 520)
 *   t         theme tokens
 *   isDark    boolean
 *   children  ReactNode
 */
const BaseModal = ({ open, onClose, title, width = 520, t, isDark, children }) => {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(4px)',
        padding: 20,
        animation: 'fade-in .15s ease',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="glass-strong"
        style={{
          width: '100%', maxWidth: width,
          borderRadius: 20,
          border: `1px solid ${t.border}`,
          boxShadow: `0 24px 64px rgba(0,0,0,.5), 0 0 0 1px ${t.accent}15`,
          overflow: 'hidden',
          animation: 'fade-in .2s ease',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '18px 22px',
          borderBottom: `1px solid ${t.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span className="font-display" style={{ fontWeight: 700, fontSize: 16, color: t.text }}>
            {title}
          </span>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.textMuted, padding: 4, borderRadius: 6, lineHeight: 0 }}
            onMouseEnter={(e) => { e.currentTarget.style.background = `${t.accent}18`; e.currentTarget.style.color = t.text; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = t.textMuted; }}
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '22px', maxHeight: '75vh', overflowY: 'auto' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default BaseModal;
