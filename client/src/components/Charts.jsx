// ─── CHART COMPONENTS ────────────────────────────────────────────
// Lightweight SVG charts — no external library needed.

// ── SparkLine ─────────────────────────────────────────────────────
// A minimal area + line chart for trend previews inside metric cards.
//
// Props:
//   data   number[]  — array of values
//   color  string    — stroke / fill color
//   height number    — pixel height of the SVG (default 40)
export const SparkLine = ({ data, color, height = 40 }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);

  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((v - min) / (max - min || 1)) * 80 - 10;
      return `${x},${y}`;
    })
    .join(" ");

  const gradId = `sg${color.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg
      viewBox="0 0 100 100"
      style={{ width: "100%", height, display: "block" }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.8" />
          <stop offset="100%" stopColor={color} stopOpacity="0"   />
        </linearGradient>
      </defs>

      {/* Gradient fill area */}
      <polyline
        fill={`url(#${gradId})`}
        stroke="none"
        points={`0,100 ${pts} 100,100`}
        opacity=".18"
      />

      {/* Line */}
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
};

// ── BarChart ──────────────────────────────────────────────────────
// Simple vertical bar chart for weekly / monthly comparisons.
//
// Props:
//   data    { label: string, value: number }[]
//   colors  string[]  — cycling color array
//   isDark  boolean
export const BarChart = ({ data, colors, isDark }) => {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        height: 80,
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <div
            style={{
              width: "100%",
              height: `${(d.value / max) * 64}px`,
              background: colors[i % colors.length],
              borderRadius: "4px 4px 0 0",
              transition: "height .5s ease",
              minHeight: 4,
            }}
          />
          <span
            style={{
              fontSize: 10,
              color: isDark ? "#7c7a9a" : "#6b69a0",
              fontFamily: "DM Sans",
            }}
          >
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
};

// ── RingChart ─────────────────────────────────────────────────────
// Circular progress ring with a centred value label.
//
// Props:
//   value    number   — 0–100
//   size     number   — outer diameter in px (default 80)
//   stroke   number   — ring thickness in px (default 8)
//   color    string   — ring color
//   sublabel string?  — small text below the value
export const RingChart = ({ value, size = 80, stroke = 8, color, sublabel }) => {
  const r    = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;

  return (
    <div
      className="ring-container"
      style={{ width: size, height: size }}
    >
      <svg
        className="ring-svg"
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)", width: size, height: size }}
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
        />
      </svg>

      <div style={{ position: "absolute", textAlign: "center" }}>
        <div
          style={{
            fontFamily: "Syne",
            fontWeight: 800,
            fontSize: size > 70 ? 16 : 13,
            color: "#f0eeff",
          }}
        >
          {value}%
        </div>
        {sublabel && (
          <div style={{ fontSize: 9, color: "#7c7a9a", marginTop: 1 }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

// ── PieChart ──────────────────────────────────────────────────────
// SVG donut chart. Each slice needs a `value` (0–100 percentage share)
// and a `color`.
//
// Props:
//   slices  { value: number, color: string }[]
//   size    number  — diameter in px (default 120)
export const PieChart = ({ slices, size = 120 }) => {
  const cx = size / 2;
  const cy = size / 2;
  const r  = size / 2 - 10;

  let acc = 0;
  const paths = slices.map((s, i) => {
    const start = acc;
    const end   = acc + (s.value / 100) * 360;
    acc = end;

    const a1 = ((start - 90) * Math.PI) / 180;
    const a2 = ((end   - 90) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const large = end - start > 180 ? 1 : 0;

    return (
      <path
        key={i}
        d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`}
        fill={s.color}
        opacity=".85"
      />
    );
  });

  return (
    <svg viewBox={`0 0 ${size} ${size}`} style={{ width: size, height: size }}>
      <circle cx={cx} cy={cy} r={r + 2} fill="rgba(255,255,255,0.03)" />
      {paths}
      {/* Donut hole */}
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#11111d" />
    </svg>
  );
};
