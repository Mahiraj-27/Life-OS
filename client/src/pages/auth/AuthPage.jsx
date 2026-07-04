import { useState } from "react";
import Icon from "../../components/Icon";
import { SparkLine } from "../../components/Charts";
import { useApp } from "../../contexts/AppContext";
import { forgotPassword, register as apiRegister } from "../../services/authService";

// ─── AUTH PAGE ───────────────────────────────────────────────────
// Handles Login, Register, and Forgot Password in one component.
// The right panel shows a preview of the dashboard UI to entice sign-up.
//
// Props:
//   type      "login" | "register" | "forgot"
//   setPage   (page: string) => void   — navigate to other screens
//   isDark    boolean
//   t         object  — theme tokens

const AuthPage = ({ type, setPage, isDark, t }) => {
  const { actions } = useApp();
  const [email, setEmail]       = useState("");
  const [pass, setPass]         = useState("");
  const [fullName, setFullName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const isForgot   = type === "forgot";
  const isRegister = type === "register";

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      if (isForgot) {
        await forgotPassword(email);
        alert("If that email is registered, we have sent a reset password link!");
        setPage("login");
      } else if (isRegister) {
        if (!fullName.trim()) {
          setError("Name is required");
          setLoading(false);
          return;
        }
        await apiRegister(email, pass, fullName);
        alert("Registration successful! Check your email to verify your account.");
        setPage("login");
      } else {
        await actions.login(email, pass);
        setPage("dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  // ── Preview card data ──────────────────────────────────────────
  const previewMetrics = [
    { label: "Tasks",  value: "7/12",  color: t.accent        },
    { label: "Study",  value: "3.5h",  color: t.accentBlue    },
    { label: "Streak", value: "14d 🔥", color: t.accentEmerald },
  ];

  const focusItems = [
    { text: "DSA Practice — Arrays & Trees", color: t.accent        },
    { text: "Resume Building",                color: t.accentBlue    },
    { text: "Spring Boot Revision",           color: t.accentEmerald },
  ];

  const habitGrid = Array.from({ length: 21 }, (_, i) => ({
    key: i,
    filled: Math.random() > 0.3,
  }));

  return (
    <div
      style={{
        minHeight: "100vh", display: "flex",
        background: t.bg, position: "relative", overflow: "hidden",
      }}
    >
      {/* ── Mesh background orbs ── */}
      <div className="mesh-bg">
        <div
          className="mesh-orb"
          style={{ width: 600, height: 600, background: t.accent, top: "-15%", left: "-10%", animationDelay: "0s" }}
        />
        <div
          className="mesh-orb"
          style={{ width: 400, height: 400, background: t.accentBlue, bottom: "-10%", right: "5%", animationDelay: "3s" }}
        />
        <div
          className="mesh-orb"
          style={{ width: 300, height: 300, background: t.accentEmerald, top: "40%", right: "30%", animationDelay: "5s", opacity: 0.07 }}
        />
      </div>

      {/* ══ LEFT — Form panel ══════════════════════════════════════ */}
      <div
        className="animate-fade-in"
        style={{
          flex: 1, display: "flex", flexDirection: "column",
          justifyContent: "center", padding: "60px 80px",
          position: "relative", zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 40 }}>
          <div
            style={{
              width: 36, height: 36, borderRadius: 10,
              background: t.gradPrimary,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 20px ${t.accent}60`,
            }}
          >
            <Icon name="zap" size={18} color="#fff" />
          </div>
          <span
            className="font-display"
            style={{ fontSize: 20, fontWeight: 800, color: t.text, letterSpacing: "-.03em" }}
          >
            LifeOS
          </span>
        </div>

        {/* Heading */}
        <h1
          className="font-display"
          style={{
            fontSize: 40, fontWeight: 800, color: t.text,
            letterSpacing: "-.04em", lineHeight: 1.1, marginBottom: 12,
            whiteSpace: "pre-line",
          }}
        >
          {isForgot
            ? "Reset your\npassword"
            : isRegister
            ? "Create your\nLifeOS account"
            : "Welcome\nback, Mahi"}
        </h1>
        <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.6, marginBottom: 36 }}>
          {isForgot
            ? "Enter your email and we'll send you reset instructions."
            : isRegister
            ? "Your personal AI operating system awaits."
            : "Your AI-powered life dashboard is ready."}
        </p>

        {/* ── Form ── */}
        <div style={{ maxWidth: 400 }}>

          {error && (
            <div
              style={{
                background: `${t.accentPink}15`,
                color: t.accentPink || "#ff4d4d",
                padding: "10px 14px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 500,
                marginBottom: 20,
                border: `1px solid ${t.accentPink}30`,
              }}
            >
              {error}
            </div>
          )}

          {/* Google SSO */}
          {!isForgot && (
            <>
              <button
                className="btn-ghost"
                style={{
                  width: "100%", display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 10,
                  marginBottom: 20, padding: "13px 20px", fontSize: 14,
                }}
              >
                <Icon name="google" size={18} />
                Continue with Google
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ flex: 1, height: 1, background: t.border }} />
                <span style={{ color: t.textDim, fontSize: 12, fontFamily: "DM Sans" }}>OR</span>
                <div style={{ flex: 1, height: 1, background: t.border }} />
              </div>
            </>
          )}

          {/* Name field (register only) */}
          {isRegister && (
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>
                FULL NAME
              </label>
              <input
                className="input"
                placeholder="Mahi Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          {/* Email */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>
              EMAIL ADDRESS
            </label>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          {!isForgot && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: t.textMuted, marginBottom: 6 }}>
                PASSWORD
              </label>
              <div style={{ position: "relative" }}>
                <input
                  className="input"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••••"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  style={{ paddingRight: 44 }}
                />
                <button
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute", right: 12, top: "50%",
                    transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer",
                    color: t.textMuted,
                  }}
                >
                  <Icon name="eye" size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Forgot link */}
          {!isRegister && !isForgot && (
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20, marginTop: -10 }}>
              <button
                onClick={() => setPage("forgot")}
                style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontSize: 13, fontWeight: 500 }}
              >
                Forgot password?
              </button>
            </div>
          )}

          {/* Submit */}
          <button
            className="btn-primary"
            style={{ width: "100%", fontSize: 15, padding: "13px 20px" }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Processing..." : isForgot ? "Send Reset Link" : isRegister ? "Create Account" : "Sign In →"}
          </button>

          {/* Footer link */}
          <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: t.textMuted }}>
            {isForgot ? (
              <>
                Remember it?{" "}
                <button
                  onClick={() => setPage("login")}
                  style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600 }}
                >
                  Back to login
                </button>
              </>
            ) : isRegister ? (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setPage("login")}
                  style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600 }}
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to LifeOS?{" "}
                <button
                  onClick={() => setPage("register")}
                  style={{ background: "none", border: "none", color: t.accent, cursor: "pointer", fontWeight: 600 }}
                >
                  Create account
                </button>
              </>
            )}
          </p>
        </div>
      </div>

      {/* ══ RIGHT — Preview panel ═══════════════════════════════════ */}
      <div
        style={{
          flex: 1, position: "relative",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: 40,
        }}
      >
        <div
          className="animate-slide-right"
          style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}
        >
          {/* Hero preview card */}
          <div
            className="glass-strong card"
            style={{ padding: 28, marginBottom: 16, animation: "float 6s ease-in-out infinite" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: t.gradPrimary,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 0 16px ${t.accent}50`,
                }}
              >
                <Icon name="brain" size={22} color="#fff" />
              </div>
              <div>
                <div className="font-display" style={{ fontWeight: 700, fontSize: 15, color: t.text }}>
                  Good morning, Mahi!
                </div>
                <div style={{ fontSize: 12, color: t.textMuted }}>
                  Life Score:{" "}
                  <span style={{ color: t.accentEmerald, fontWeight: 700 }}>82 / 100</span>
                </div>
              </div>
            </div>

            {/* Mini metric chips */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
              {previewMetrics.map((m, i) => (
                <div
                  key={i}
                  style={{
                    background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
                    borderRadius: 10, padding: "12px 10px", textAlign: "center",
                  }}
                >
                  <div className="font-display" style={{ fontWeight: 800, fontSize: 17, color: m.color }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* Focus list */}
            <div>
              <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 8, fontWeight: 600 }}>
                TODAY'S FOCUS
              </div>
              {focusItems.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.color }} />
                  <span style={{ fontSize: 13, color: t.text }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom two mini cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

            {/* Productivity sparkline */}
            <div className="glass-strong card" style={{ padding: 18 }}>
              <div style={{ fontSize: 11, color: t.textMuted, fontWeight: 600, marginBottom: 8 }}>
                PRODUCTIVITY
              </div>
              <SparkLine data={[60, 75, 55, 80, 72, 88, 82]} color={t.accent} height={40} />
              <div className="font-display" style={{ fontWeight: 800, fontSize: 22, color: t.accent, marginTop: 4 }}>
                82%
              </div>
            </div>

            {/* Habit heatmap */}
            <div className="glass-strong card" style={{ padding: 18 }}>
              <div style={{ fontSize: 11, color: t.textMuted, fontWeight: 600, marginBottom: 8 }}>
                HABIT STREAK
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3, marginBottom: 8 }}>
                {habitGrid.map((d) => (
                  <div
                    key={d.key}
                    className="habit-dot"
                    style={{
                      background: d.filled ? t.accentEmerald : "rgba(255,255,255,0.06)",
                      opacity: d.filled ? 0.8 + Math.random() * 0.2 : 1,
                    }}
                  />
                ))}
              </div>
              <div className="font-display" style={{ fontWeight: 800, fontSize: 22, color: t.accentEmerald }}>
                14 🔥
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
