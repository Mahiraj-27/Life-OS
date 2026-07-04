/**
 * @file components/ui/States.jsx
 * Loading, Empty, and Error state components.
 * Keeps all pages DRY and consistent.
 */

// ─── LOADING SPINNER ─────────────────────────────────────────────
export const LoadingSpinner = ({ t, message = 'Loading...' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', gap: 16 }}>
    <div style={{
      width: 40, height: 40, borderRadius: '50%',
      border: `3px solid ${t.border}`,
      borderTop: `3px solid ${t.accent}`,
      animation: 'spin-slow .8s linear infinite',
    }} />
    <span style={{ color: t.textMuted, fontSize: 14 }}>{message}</span>
    <style>{`@keyframes spin-slow { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// ─── EMPTY STATE ─────────────────────────────────────────────────
export const EmptyState = ({ icon, title, subtitle, action, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', gap: 12, textAlign: 'center' }}>
    <div style={{
      fontSize: 48, marginBottom: 8,
      filter: 'grayscale(30%)',
      animation: 'float 4s ease-in-out infinite',
    }}>
      {icon || '📭'}
    </div>
    <div className="font-display" style={{ fontWeight: 700, fontSize: 18, color: t.text }}>{title}</div>
    {subtitle && <div style={{ fontSize: 14, color: t.textMuted, maxWidth: 320, lineHeight: 1.6 }}>{subtitle}</div>}
    {action && (
      <button className="btn-primary" style={{ marginTop: 8, padding: '10px 22px', fontSize: 13 }} onClick={action.onClick}>
        {action.label}
      </button>
    )}
  </div>
);

// ─── ERROR STATE ──────────────────────────────────────────────────
export const ErrorState = ({ message, onRetry, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', gap: 12, textAlign: 'center' }}>
    <div style={{ fontSize: 40 }}>⚠️</div>
    <div className="font-display" style={{ fontWeight: 700, fontSize: 16, color: '#ef4444' }}>Something went wrong</div>
    <div style={{ fontSize: 13, color: t.textMuted, maxWidth: 300 }}>{message || 'An unexpected error occurred. Please try again.'}</div>
    {onRetry && (
      <button className="btn-ghost" style={{ marginTop: 8, padding: '9px 20px', fontSize: 13 }} onClick={onRetry}>
        ↺ Try Again
      </button>
    )}
  </div>
);

// ─── CONFIRM DIALOG ───────────────────────────────────────────────
export const ConfirmDialog = ({ open, title, message, onConfirm, onCancel, t, isDark, danger = false }) => {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 300,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)',
      animation: 'fade-in .15s ease',
    }}
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div className="glass-strong" style={{
        width: 380, borderRadius: 16,
        border: `1px solid ${danger ? '#ef444430' : t.border}`,
        padding: 28,
        boxShadow: '0 20px 60px rgba(0,0,0,.5)',
        animation: 'fade-in .2s ease',
      }}>
        <div style={{ fontSize: 32, marginBottom: 12, textAlign: 'center' }}>{danger ? '🗑️' : '❓'}</div>
        <div className="font-display" style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 8, textAlign: 'center' }}>
          {title || 'Are you sure?'}
        </div>
        <div style={{ fontSize: 13.5, color: t.textMuted, marginBottom: 24, textAlign: 'center', lineHeight: 1.6 }}>
          {message || 'This action cannot be undone.'}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-ghost" onClick={onCancel} style={{ flex: 1, padding: '10px', fontSize: 13 }}>Cancel</button>
          <button onClick={onConfirm} style={{
            flex: 1, padding: '10px', fontSize: 13, fontWeight: 600, borderRadius: 10,
            border: 'none', cursor: 'pointer', transition: 'all .2s',
            background: danger ? '#ef4444' : t.gradPrimary, color: '#fff',
            boxShadow: danger ? '0 4px 16px #ef444440' : `0 4px 16px ${t.accent}40`,
          }}>
            {danger ? 'Delete' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── INLINE SAVING INDICATOR ─────────────────────────────────────
export const SavingDot = ({ saving, t }) => {
  if (!saving) return null;
  return (
    <span style={{ fontSize: 11, color: t.textMuted, display: 'flex', alignItems: 'center', gap: 5 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.accent, display: 'inline-block', animation: 'pulse-glow 1s ease-in-out infinite' }} />
      Saving…
    </span>
  );
};
