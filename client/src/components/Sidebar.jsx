import Icon from "./Icon";

// ─── SIDEBAR ─────────────────────────────────────────────────────
// Collapsible left navigation panel.
//
// Props:
//   open          boolean
//   activePage    string
//   setActivePage (page: string) => void
//   t             object  — theme tokens
//   isDark        boolean

const NAV_ITEMS = [
  { id: "Dashboard", icon: "dashboard", label: "Dashboard"    },
  { id: "Tasks",     icon: "tasks",     label: "Tasks & Notes" },
  { id: "Study",     icon: "study",     label: "Study Tracker" },
  { id: "Habits",    icon: "habits",    label: "Habits"        },
  { id: "Goals",     icon: "goals",     label: "Goals & Career"},
  { id: "Expenses",  icon: "expenses",  label: "Expenses"      },
  { id: "Monitor",   icon: "monitor",   label: "Smart Monitor" },
  { id: "AI",        icon: "ai",        label: "AI Coach"      },
];

const QUICK_STATS = [
  { label: "Life Score", value: "82", unit: "/100", color: (t) => t.accentEmerald },
  { label: "Streak",     value: "14", unit: "d 🔥",  color: () => "#f59e0b"       },
];

const Sidebar = ({ open, activePage, setActivePage, t, isDark }) => (
  <aside
    style={{
      width:    open ? 220 : 0,
      minWidth: open ? 220 : 0,
      overflow: "hidden",
      transition: "all .3s cubic-bezier(.4,0,.2,1)",
      borderRight: `1px solid ${t.border}`,
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: isDark ? "#0a0a12" : "#fcfcff",
    }}
  >
    {/* ── Scrollable body ── */}
    <div style={{ padding: "16px 12px", flex: 1, overflowY: "auto" }}>

      {/* Quick stat chips */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
        {QUICK_STATS.map((s, i) => (
          <div
            key={i}
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
              border: `1px solid ${t.border}`,
              borderRadius: 10,
              padding: "10px 10px 8px",
            }}
          >
            <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, color: s.color(t) }}>
              {s.value}
              <span style={{ fontSize: 11, fontWeight: 500, color: t.textMuted }}>{s.unit}</span>
            </div>
            <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Section label */}
      <div
        style={{
          fontSize: 10, fontWeight: 700, color: t.textDim,
          letterSpacing: ".1em", marginBottom: 8, paddingLeft: 12,
        }}
      >
        NAVIGATION
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map((item) => (
        <div
          key={item.id}
          className={`sidebar-item ${activePage === item.id ? "active" : ""}`}
          onClick={() => setActivePage(item.id)}
        >
          <Icon
            name={item.icon}
            size={16}
            color={activePage === item.id ? t.accent : t.textMuted}
          />
          <span>{item.label}</span>
        </div>
      ))}

      <div style={{ height: 1, background: t.border, margin: "16px 0" }} />

      {/* Settings */}
      <div className="sidebar-item" style={{ color: t.textMuted }}>
        <Icon name="settings" size={16} color={t.textMuted} />
        <span>Settings</span>
      </div>
    </div>

    {/* ── User footer ── */}
    <div style={{ padding: 12, borderTop: `1px solid ${t.border}` }}>
      <div
        style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "8px 10px", borderRadius: 10,
          background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 32, height: 32, borderRadius: "50%",
            background: t.gradPrimary,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Syne", fontWeight: 800, color: "#fff", fontSize: 14,
          }}
        >
          M
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>Mahi Sharma</div>
          <div style={{ fontSize: 11, color: t.textMuted }}>Pro Plan</div>
        </div>
      </div>
    </div>
  </aside>
);

export default Sidebar;
