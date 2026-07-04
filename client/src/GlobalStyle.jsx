// ─── GLOBAL STYLES ───────────────────────────────────────────────
// Injects all base CSS variables, resets, utility classes, and animations.

const GlobalStyle = ({ isDark, t }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 14px; scroll-behavior: smooth; }
    body {
      font-family: 'DM Sans', sans-serif;
      background: ${t.bg};
      color: ${t.text};
      transition: background .3s, color .3s;
      overflow-x: hidden;
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${t.accent}44; border-radius: 999px; }
    ::-webkit-scrollbar-thumb:hover { background: ${t.accent}88; }

    /* ── Font helpers ── */
    .font-display { font-family: 'Syne', sans-serif; }
    .font-mono    { font-family: 'JetBrains Mono', monospace; }

    /* ── Glass ── */
    .glass {
      background: ${isDark ? "rgba(17,17,29,0.7)" : "rgba(255,255,255,0.7)"};
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }
    .glass-strong {
      background: ${isDark ? "rgba(17,17,29,0.92)" : "rgba(255,255,255,0.92)"};
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
    }

    /* ── Card ── */
    .card {
      background: ${t.card};
      border: 1px solid ${t.border};
      border-radius: 16px;
      transition: all .25s cubic-bezier(.4,0,.2,1);
    }
    .card:hover {
      border-color: ${t.borderHover};
      box-shadow: 0 0 24px ${t.accent}15, 0 8px 32px rgba(0,0,0,.2);
    }

    /* ── Buttons ── */
    .btn-primary {
      background: ${t.gradPrimary};
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      cursor: pointer;
      transition: all .2s;
      box-shadow: 0 4px 16px ${t.accent}40;
    }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 24px ${t.accent}60; }

    .btn-ghost {
      background: transparent;
      color: ${t.textMuted};
      border: 1px solid ${t.border};
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      cursor: pointer;
      transition: all .2s;
    }
    .btn-ghost:hover { color: ${t.text}; border-color: ${t.accent}66; background: ${t.accent}0a; }

    /* ── Sidebar item ── */
    .sidebar-item {
      display: flex; align-items: center; gap: 10px;
      padding: 9px 12px; border-radius: 10px;
      cursor: pointer; transition: all .2s;
      color: ${t.textMuted}; font-weight: 500; font-size: 13.5px;
    }
    .sidebar-item:hover { background: ${t.accent}12; color: ${t.text}; }
    .sidebar-item.active { background: ${t.accent}18; color: ${t.accent}; font-weight: 600; }
    .sidebar-item.active svg { filter: drop-shadow(0 0 6px ${t.accent}88); }

    /* ── Input ── */
    .input {
      background: ${isDark ? "#0c0c14" : "#f7f7ff"};
      border: 1px solid ${t.border};
      border-radius: 10px;
      padding: 10px 14px;
      color: ${t.text};
      font-family: 'DM Sans', sans-serif;
      font-size: 13.5px;
      outline: none;
      transition: all .2s;
      width: 100%;
    }
    .input:focus { border-color: ${t.accent}88; box-shadow: 0 0 0 3px ${t.accent}15; }
    .input::placeholder { color: ${t.textDim}; }

    /* ── Utilities ── */
    .badge {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 9px; border-radius: 999px;
      font-size: 11.5px; font-weight: 600; font-family: 'DM Sans', sans-serif;
    }
    .progress-bar {
      height: 6px; border-radius: 999px;
      background: ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"};
      overflow: hidden;
    }
    .progress-fill { height: 100%; border-radius: 999px; transition: width .8s cubic-bezier(.4,0,.2,1); }
    .tag {
      font-size: 11px; font-weight: 600; padding: 2px 8px;
      border-radius: 999px; font-family: 'JetBrains Mono', monospace;
      letter-spacing: .03em;
    }

    /* ── Keyframes ── */
    @keyframes pulse-glow  { 0%,100%{opacity:1} 50%{opacity:.5} }
    @keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
    @keyframes fade-in     { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slide-in-left  { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
    @keyframes slide-in-right { from{opacity:0;transform:translateX(20px)}  to{opacity:1;transform:translateX(0)} }

    .animate-fade-in   { animation: fade-in .5s ease forwards; }
    .animate-slide-left  { animation: slide-in-left  .4s ease forwards; }
    .animate-slide-right { animation: slide-in-right .4s ease forwards; }
    .anim-delay-1 { animation-delay: .1s; opacity: 0; }
    .anim-delay-2 { animation-delay: .2s; opacity: 0; }
    .anim-delay-3 { animation-delay: .3s; opacity: 0; }
    .anim-delay-4 { animation-delay: .4s; opacity: 0; }

    /* ── Chat bubbles ── */
    .chat-bubble-ai {
      background: ${isDark ? "rgba(139,92,246,0.1)" : "rgba(124,58,237,0.07)"};
      border: 1px solid ${t.accent}25;
      border-radius: 16px 16px 16px 4px;
      padding: 12px 16px; color: ${t.text};
    }
    .chat-bubble-user {
      background: ${t.gradPrimary};
      border-radius: 16px 16px 4px 16px;
      padding: 12px 16px; color: #fff;
    }

    /* ── Kanban ── */
    .kanban-col {
      background: ${isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)"};
      border: 1px solid ${t.border};
      border-radius: 14px; padding: 14px; min-height: 200px;
    }

    /* ── Habit dot ── */
    .habit-dot { width:14px;height:14px;border-radius:4px;transition:all .2s;cursor:pointer; }
    .habit-dot:hover { transform: scale(1.2); }

    /* ── Ring ── */
    .ring-container { position:relative;display:inline-flex;align-items:center;justify-content:center; }
    svg.ring-svg circle { transition: stroke-dashoffset .8s cubic-bezier(.4,0,.2,1); }

    /* ── Mesh background orbs ── */
    .mesh-bg { position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden; }
    .mesh-orb { position:absolute;border-radius:50%;filter:blur(80px);opacity:.12;animation:float 8s ease-in-out infinite; }

    /* ── Misc ── */
    .notification-dot {
      width:8px;height:8px;border-radius:50%;background:${t.accentPink};
      position:absolute;top:-2px;right:-2px;box-shadow:0 0 8px ${t.accentPink}80;
    }
    .life-score-ring { filter: drop-shadow(0 0 12px ${t.accentEmerald}60); }

    /* ── Table ── */
    table  { width:100%;border-collapse:collapse; }
    th {
      font-family:'Syne',sans-serif;font-size:11px;font-weight:700;
      letter-spacing:.08em;text-transform:uppercase;color:${t.textMuted};
      padding:8px 12px;text-align:left;border-bottom:1px solid ${t.border};
    }
    td { padding:10px 12px;border-bottom:1px solid ${t.border}30;font-size:13px;color:${t.text}; }
    tr:last-child td { border-bottom:none; }
    tr:hover td { background:${t.accent}08; }

    /* ── Typography helpers ── */
    .section-title    { font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:${t.text};letter-spacing:-.01em; }
    .section-subtitle { font-size:12.5px;color:${t.textMuted};margin-top:2px; }
    .metric-value     { font-family:'Syne',sans-serif;font-size:28px;font-weight:800;color:${t.text};letter-spacing:-.03em; }
    .metric-label     { font-size:12px;color:${t.textMuted};font-weight:500;margin-top:2px; }
  `}</style>
);

export default GlobalStyle;
