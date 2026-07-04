import { useState } from "react";
import Icon from "./Icon";

// ─── NAVBAR ──────────────────────────────────────────────────────
// Top sticky navigation bar.
//
// Props:
//   isDark        boolean
//   setIsDark     (val: boolean) => void
//   sidebarOpen   boolean
//   setSidebarOpen (val: boolean) => void
//   activePage    string   — current page name shown as breadcrumb
//   t             object  — current theme tokens

const NOTIFICATIONS = [
  { icon: "🎯", text: "DSA goal 75% complete!",          time: "2m ago"  },
  { icon: "🔥", text: "14-day habit streak achieved!",    time: "1h ago"  },
  { icon: "💡", text: "AI Coach has new insights for you",time: "3h ago"  },
  { icon: "⚠️", text: "Study time is below today's target",time: "5h ago" },
];

const Navbar = ({ isDark, setIsDark, sidebarOpen, setSidebarOpen, activePage, t }) => {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <nav
      className="glass-strong"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: `1px solid ${t.border}`,
        padding: "0 20px",
        height: 56,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      {/* ── Hamburger ── */}
      <button
        className="btn-ghost"
        style={{ padding: "7px 8px", border: "none", display: "flex" }}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        title="Toggle sidebar"
      >
        <Icon name="menu" size={18} color={t.textMuted} />
      </button>

      {/* ── Logo ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        <div
          style={{
            width: 28, height: 28, borderRadius: 8,
            background: t.gradPrimary,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 12px ${t.accent}50`,
          }}
        >
          <Icon name="zap" size={14} color="#fff" />
        </div>
        <span
          className="font-display"
          style={{ fontSize: 16, fontWeight: 800, color: t.text, letterSpacing: "-.03em" }}
        >
          LifeOS
        </span>
        <span
          className="tag"
          style={{ background: `${t.accent}20`, color: t.accent, marginLeft: 2, fontSize: 10 }}
        >
          PRO
        </span>
      </div>

      {/* ── Breadcrumb ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <Icon name="chevron" size={14} color={t.textDim} />
        <span
          className="font-display"
          style={{ fontSize: 13, color: t.textMuted, fontWeight: 500 }}
        >
          {activePage}
        </span>
      </div>

      {/* ── Search ── */}
      <div style={{ flex: 1, maxWidth: 360, margin: "0 auto", position: "relative" }}>
        <Icon
          name="search" size={14} color={t.textDim}
          style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
        />
        <input
          className="input"
          placeholder="Search everything…"
          style={{ paddingLeft: 36, height: 34, fontSize: 13 }}
        />
        <span
          style={{
            position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
            fontSize: 10, color: t.textDim,
            fontFamily: "JetBrains Mono",
            background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
            padding: "2px 6px", borderRadius: 4,
          }}
        >
          ⌘K
        </span>
      </div>

      <div style={{ flex: 1 }} />

      {/* ── Action buttons ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>

        {/* Notification bell */}
        <button
          className="btn-ghost"
          style={{ padding: "7px 8px", border: "none", position: "relative" }}
          onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
        >
          <Icon name="bell" size={17} color={t.textMuted} />
          <div className="notification-dot" />

          {showNotif && (
            <div
              className="glass-strong card animate-fade-in"
              style={{
                position: "absolute", top: "calc(100% + 8px)", right: 0,
                width: 300, padding: 12, zIndex: 100, textAlign: "left",
              }}
            >
              <div
                className="font-display"
                style={{ fontWeight: 700, fontSize: 13, color: t.text, marginBottom: 10 }}
              >
                Notifications
              </div>
              {NOTIFICATIONS.map((n, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex", gap: 10, padding: "8px 0",
                    borderBottom: i < NOTIFICATIONS.length - 1 ? `1px solid ${t.border}` : "none",
                  }}
                >
                  <span style={{ fontSize: 18 }}>{n.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, color: t.text }}>{n.text}</div>
                    <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </button>

        {/* Dark / Light toggle */}
        <button
          className="btn-ghost"
          style={{ padding: "7px 8px", border: "none" }}
          onClick={() => setIsDark(!isDark)}
          title="Toggle theme"
        >
          <Icon name={isDark ? "sun" : "moon"} size={17} color={t.textMuted} />
        </button>

        {/* Avatar / profile */}
        <div
          style={{
            width: 30, height: 30, borderRadius: "50%",
            background: t.gradPrimary,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer",
            fontFamily: "Syne", fontWeight: 800, fontSize: 13, color: "#fff",
            boxShadow: `0 0 10px ${t.accent}50`,
            marginLeft: 4, flexShrink: 0,
          }}
          onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
        >
          M

          {showProfile && (
            <div
              className="glass-strong card animate-fade-in"
              style={{
                position: "absolute", top: "calc(100% + 8px)", right: 0,
                width: 200, padding: 12, zIndex: 100, textAlign: "left",
              }}
            >
              <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, color: t.text }}>
                Mahi Sharma
              </div>
              <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 10 }}>
                Pro Plan
              </div>
              {["Profile", "Settings", "Sign Out"].map((item) => (
                <div
                  key={item}
                  style={{
                    padding: "8px 10px", borderRadius: 8, cursor: "pointer",
                    fontSize: 13, color: item === "Sign Out" ? "#ef4444" : t.text,
                    transition: "background .15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.background = `${t.accent}12`)}
                  onMouseLeave={(e) => (e.target.style.background = "transparent")}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
