import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── USERS ───────────────────────────────────────────────────────
const USERS = [
  { username: "admin", password: "123@aaa", name: "Adna Ahmed", role: "Administrator", avatar: "👩‍💼" }
];

// ─── DATA ────────────────────────────────────────────────────────
const WEEKLY = [
  { day: "Mon", responses: 12, prev: 8 },
  { day: "Tue", responses: 19, prev: 14 },
  { day: "Wed", responses: 8,  prev: 11 },
  { day: "Thu", responses: 27, prev: 19 },
  { day: "Fri", responses: 31, prev: 22 },
  { day: "Sat", responses: 14, prev: 16 },
  { day: "Sun", responses: 13, prev: 10 },
];
const RATINGS = [
  { label: "5 ★", count: 48, fill: "#6366F1" },
  { label: "4 ★", count: 36, fill: "#8B5CF6" },
  { label: "3 ★", count: 24, fill: "#A78BFA" },
  { label: "2 ★", count: 10, fill: "#F472B6" },
  { label: "1 ★", count: 6,  fill: "#FB7185" },
];
const SOURCES = [
  { name: "Social Media", value: 40, color: "#6366F1" },
  { name: "Referral",     value: 28, color: "#F472B6" },
  { name: "Search",       value: 22, color: "#34D399" },
  { name: "Ad",           value: 10, color: "#FBBF24" },
];
const SURVEYS = [
  { title: "Customer Satisfaction Q2", status: "live",  responses: 124, questions: 3, avg: 4.5 },
  { title: "Product Feedback Launch",  status: "live",  responses: 58,  questions: 3, avg: 4.1 },
  { title: "Employee NPS Survey",      status: "draft", responses: 0,   questions: 2, avg: 0   },
  { title: "Sales Survey",             status: "draft", responses: 0,   questions: 1, avg: 0   },
];
const ACTIVITY = [
  { time: "2 min ago",  action: "New response on Customer Satisfaction Q2", type: "response"  },
  { time: "15 min ago", action: "Sales Survey was created",                  type: "create"    },
  { time: "1 hr ago",   action: "Product Feedback reached 58 responses",     type: "milestone" },
  { time: "3 hrs ago",  action: "New response on Product Feedback",           type: "response"  },
  { time: "Yesterday",  action: "Employee NPS Survey drafted",                type: "create"    },
];

// ─── COLORS ──────────────────────────────────────────────────────
const S = {
  bg: "#0F0E2A", card: "#1E1B4B", border: "rgba(99,102,241,0.15)",
  text: "#E0E7FF", muted: "#6B7DB3",
};

// ─── LOGIN PAGE ──────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleLogin = () => {
    if (!username || !password) { setError("Fadlan username iyo password buuxi!"); return; }
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.username === username && u.password === password);
      if (user) { setError(""); onLogin(user); }
      else { setError("Username ama password-ka waa khalad!"); setLoading(false); }
    }, 800);
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.07)",
    border: "1.5px solid rgba(99,102,241,0.3)", borderRadius: 12,
    color: "#E0E7FF", padding: "14px 16px", fontSize: 15,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
    transition: "border-color 0.2s"
  };

  return (
    <div style={{
      minHeight: "100vh", background: S.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      position: "relative", overflow: "hidden"
    }}>
      {/* Background decorations */}
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)", top: -100, right: -100 }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)", bottom: -100, left: -100 }} />

      <div style={{
        background: "rgba(30,27,75,0.9)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(99,102,241,0.2)", borderRadius: 24,
        padding: "44px 40px", width: "100%", maxWidth: 420,
        boxShadow: "0 32px 80px rgba(0,0,0,0.5)", position: "relative", zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, margin: "0 auto 16px",
            boxShadow: "0 8px 32px rgba(99,102,241,0.4)"
          }}>📊</div>
          <div style={{ color: "#fff", fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px" }}>SurveyPro</div>
          <div style={{ color: S.muted, fontSize: 13, marginTop: 4 }}>Business Dashboard — Sign in</div>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 10, padding: "10px 14px", marginBottom: 18,
            color: "#FCA5A5", fontSize: 13, textAlign: "center"
          }}>⚠️ {error}</div>
        )}

        {/* Username */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ color: S.muted, fontSize: 12, fontWeight: 600, display: "block", marginBottom: 6 }}>USERNAME</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>👤</span>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="admin"
              style={{ ...inputStyle, paddingLeft: 42 }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ color: S.muted, fontSize: 12, fontWeight: 600, display: "block", marginBottom: 6 }}>PASSWORD</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔒</span>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              placeholder="••••••••"
              style={{ ...inputStyle, paddingLeft: 42, paddingRight: 48 }}
            />
            <button onClick={() => setShowPass(!showPass)} style={{
              position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", color: S.muted, cursor: "pointer", fontSize: 16
            }}>{showPass ? "🙈" : "👁️"}</button>
          </div>
        </div>

        {/* Login Button */}
        <button onClick={handleLogin} disabled={loading} style={{
          width: "100%", background: loading ? "rgba(99,102,241,0.5)" : "linear-gradient(135deg, #6366F1, #8B5CF6)",
          border: "none", borderRadius: 12, color: "#fff",
          padding: "15px 0", fontSize: 15, fontWeight: 800, cursor: loading ? "default" : "pointer",
          boxShadow: loading ? "none" : "0 8px 24px rgba(99,102,241,0.4)",
          transition: "all 0.2s"
        }}>
          {loading ? "⏳ Logging in..." : "🚀 Sign In"}
        </button>



        <div style={{ marginTop: 20, textAlign: "center", color: S.muted, fontSize: 11 }}>
          SurveyPro Business • Adna Ahmed • 2026
        </div>
      </div>
    </div>
  );
}

// ─── REPORT MODAL ────────────────────────────────────────────────
function ReportModal({ user, onClose }) {
  const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
      backdropFilter: "blur(6px)", zIndex: 999,
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      overflowY: "auto", padding: "24px 0"
    }}>
      <div style={{ background: "#fff", width: "100%", maxWidth: 820, borderRadius: 16, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.5)", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
        {/* Control Bar */}
        <div style={{ background: "#1E1B4B", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#A5B4FC", fontWeight: 700, fontSize: 14 }}>📄 Survey Performance Report</span>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => window.print()} style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)", border: "none", borderRadius: 8, color: "#fff", padding: "8px 18px", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>🖨️ Print / Save PDF</button>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, color: "#fff", padding: "8px 14px", cursor: "pointer", fontSize: 13 }}>✕ Close</button>
          </div>
        </div>

        <div style={{ padding: "36px 44px", color: "#1E1B4B" }}>
          {/* Header */}
          <div style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)", borderRadius: 14, padding: "28px 32px", marginBottom: 30, color: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", opacity: 0.8, marginBottom: 6 }}>SURVEYPRO BUSINESS</div>
                <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.5px", marginBottom: 4 }}>Survey Performance Report</div>
                <div style={{ opacity: 0.8, fontSize: 13 }}>Weekly Overview — Generated {today}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22 }}>{user.avatar}</div>
                <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>{user.name}</div>
                <div style={{ opacity: 0.7, fontSize: 12 }}>{user.role}</div>
                <div style={{ opacity: 0.6, fontSize: 11, marginTop: 2 }}>@{user.username}</div>
              </div>
            </div>
          </div>

          {/* KPIs */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>Key Performance Indicators</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
              {[
                { label: "Total Responses", value: "182", change: "+12%", color: "#6366F1" },
                { label: "Active Surveys",  value: "2",   change: "of 4",  color: "#EC4899" },
                { label: "Avg. Rating",     value: "4.2★", change: "+5%", color: "#F59E0B" },
                { label: "Completion Rate", value: "78%",  change: "+5%",  color: "#10B981" },
              ].map(k => (
                <div key={k.label} style={{ border: `2px solid ${k.color}22`, borderRadius: 12, padding: "16px 18px", borderLeft: `4px solid ${k.color}` }}>
                  <div style={{ fontSize: 11, color: "#64748B", marginBottom: 4 }}>{k.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: k.color }}>{k.value}</div>
                  <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{k.change} this week</div>
                </div>
              ))}
            </div>
          </div>

          {/* Surveys Table */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>Survey Overview</div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#F1F5FF" }}>
                  {["Survey Title", "Status", "Responses", "Questions", "Avg Rating"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#475569", fontWeight: 700, fontSize: 11, textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SURVEYS.map((sv, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #F1F5FF", background: i % 2 === 0 ? "#fff" : "#FAFBFF" }}>
                    <td style={{ padding: "12px 14px", fontWeight: 600, color: "#1E293B" }}>{sv.title}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: sv.status === "live" ? "#DCFCE7" : "#FEF9C3", color: sv.status === "live" ? "#16A34A" : "#A16207", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700 }}>
                        {sv.status === "live" ? "● Live" : "◌ Draft"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", fontWeight: 700, color: "#6366F1" }}>{sv.responses}</td>
                    <td style={{ padding: "12px 14px", color: "#64748B" }}>{sv.questions}</td>
                    <td style={{ padding: "12px 14px", color: "#F59E0B", fontWeight: 700 }}>{sv.avg > 0 ? `${sv.avg} ★` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Rating Bars */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>Rating Distribution</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {RATINGS.map(r => (
                <div key={r.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 30, fontWeight: 700, fontSize: 13, color: "#1E293B" }}>{r.label}</span>
                  <div style={{ flex: 1, height: 18, background: "#F1F5FF", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${(r.count / 48) * 100}%`, height: "100%", background: r.fill, borderRadius: 4 }} />
                  </div>
                  <span style={{ width: 40, textAlign: "right", fontWeight: 700, fontSize: 13, color: r.fill }}>{r.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly bars */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>Weekly Response Volume</div>
            <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 80 }}>
              {WEEKLY.map(d => (
                <div key={d.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ fontSize: 10, color: "#6366F1", fontWeight: 700 }}>{d.responses}</div>
                  <div style={{ width: "100%", background: "linear-gradient(180deg,#6366F1,#8B5CF6)", borderRadius: "4px 4px 0 0", height: `${(d.responses / 31) * 56}px` }} />
                  <div style={{ fontSize: 10, color: "#94A3B8" }}>{d.day}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: 18, display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontSize: 11, color: "#94A3B8" }}>SurveyPro Business • Confidential Report • {user.name}</div>
            <div style={{ fontSize: 11, color: "#94A3B8" }}>Generated: {today} • github.com/adna2022</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CUSTOM TOOLTIP ──────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1E1B4B", border: "1px solid #4338CA", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#E0E7FF" }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => <div key={i} style={{ color: p.color }}>{p.name}: <b>{p.value}</b></div>)}
    </div>
  );
};

// ─── DASHBOARD ───────────────────────────────────────────────────
function Dashboard({ user, onLogout }) {
  const [showReport, setShowReport] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: S.bg, fontFamily: "'Inter','Segoe UI',system-ui,sans-serif", color: S.text, padding: "28px 32px" }}>

      {showReport && <ReportModal user={user} onClose={() => setShowReport(false)} />}

      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#6366F1,#8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📊</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px" }}>SurveyPro</div>
            <div style={{ color: S.muted, fontSize: 12 }}>Welcome back, {user.name} 👋</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {/* Report Button */}
          <button onClick={() => setShowReport(true)} style={{
            background: "linear-gradient(135deg,#10B981,#059669)",
            border: "none", borderRadius: 10, color: "#fff",
            padding: "9px 20px", cursor: "pointer", fontSize: 13, fontWeight: 700,
            display: "flex", alignItems: "center", gap: 6,
            boxShadow: "0 4px 16px rgba(16,185,129,0.35)"
          }}>📄 Export Report</button>

          {/* User Menu */}
          <div style={{ position: "relative" }}>
            <button onClick={() => setShowUserMenu(!showUserMenu)} style={{
              background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: 10, color: S.text, padding: "8px 14px",
              cursor: "pointer", fontSize: 13, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 8
            }}>
              <span style={{ fontSize: 18 }}>{user.avatar}</span>
              <span>{user.username}</span>
              <span style={{ fontSize: 10 }}>▼</span>
            </button>

            {showUserMenu && (
              <div style={{
                position: "absolute", right: 0, top: "calc(100% + 8px)",
                background: S.card, border: `1px solid ${S.border}`,
                borderRadius: 12, minWidth: 200, zIndex: 50,
                boxShadow: "0 16px 40px rgba(0,0,0,0.4)", overflow: "hidden"
              }}>
                <div style={{ padding: "14px 16px", borderBottom: `1px solid ${S.border}` }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{user.name}</div>
                  <div style={{ color: S.muted, fontSize: 12, marginTop: 2 }}>{user.role}</div>
                  <div style={{ color: "#A5B4FC", fontSize: 11, marginTop: 1 }}>@{user.username}</div>
                </div>
                <button onClick={() => { setShowUserMenu(false); setShowReport(true); }} style={{
                  width: "100%", background: "none", border: "none", color: S.text,
                  padding: "12px 16px", cursor: "pointer", fontSize: 13, textAlign: "left",
                  display: "flex", alignItems: "center", gap: 8
                }}>📄 Export Report</button>
                <button onClick={onLogout} style={{
                  width: "100%", background: "rgba(239,68,68,0.1)", border: "none",
                  color: "#FCA5A5", padding: "12px 16px", cursor: "pointer",
                  fontSize: 13, textAlign: "left", display: "flex", alignItems: "center", gap: 8,
                  borderTop: `1px solid ${S.border}`
                }}>🚪 Sign Out</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
        {[
          { label: "Total Responses", value: "182", sub: "+12% this week", icon: "📥", g: "linear-gradient(135deg,#6366F1,#4F46E5)" },
          { label: "Active Surveys",  value: "2",   sub: "of 4 total",     icon: "📋", g: "linear-gradient(135deg,#EC4899,#DB2777)" },
          { label: "Avg. Rating",     value: "4.2★", sub: "+5% this week", icon: "⭐", g: "linear-gradient(135deg,#F59E0B,#D97706)" },
          { label: "Completion Rate", value: "78%",  sub: "+5% improvement", icon: "✅", g: "linear-gradient(135deg,#10B981,#059669)" },
        ].map(k => (
          <div key={k.label} style={{ background: k.g, borderRadius: 18, padding: "20px 22px", boxShadow: "0 8px 30px rgba(0,0,0,0.18)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -16, top: -16, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
            <div style={{ fontSize: 26, marginBottom: 8 }}>{k.icon}</div>
            <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>{k.label}</div>
            <div style={{ color: "#fff", fontSize: 30, fontWeight: 900, margin: "4px 0" }}>{k.value}</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 12 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: S.card, borderRadius: 18, padding: 22, border: `1px solid ${S.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Response Trend</div>
              <div style={{ color: S.muted, fontSize: 12, marginTop: 2 }}>This week vs last week</div>
            </div>
            <div style={{ background: "rgba(99,102,241,0.15)", borderRadius: 8, padding: "5px 12px", fontSize: 12, color: "#A5B4FC", fontWeight: 700 }}>▲ +24%</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={WEEKLY}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity={0.4} /><stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EC4899" stopOpacity={0.2} /><stop offset="100%" stopColor="#EC4899" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: S.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: S.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: S.muted, paddingTop: 8 }} />
              <Area type="monotone" dataKey="responses" name="This week" stroke="#6366F1" strokeWidth={2.5} fill="url(#g1)" dot={{ fill: "#6366F1", r: 3, strokeWidth: 0 }} />
              <Area type="monotone" dataKey="prev" name="Last week" stroke="#EC4899" strokeWidth={2} fill="url(#g2)" strokeDasharray="5 3" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: S.card, borderRadius: 18, padding: 22, border: `1px solid ${S.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Traffic Sources</div>
          <div style={{ color: S.muted, fontSize: 12, marginBottom: 10 }}>Where respondents come from</div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PieChart width={150} height={150}>
              <Pie data={SOURCES} cx={70} cy={70} innerRadius={42} outerRadius={64} dataKey="value" paddingAngle={4}>
                {SOURCES.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
          </div>
          {SOURCES.map(d => (
            <div key={d.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                <span style={{ color: S.muted, fontSize: 12 }}>{d.name}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 50, height: 4, background: "rgba(99,102,241,0.15)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: `${d.value}%`, height: "100%", background: d.color }} />
                </div>
                <span style={{ color: S.text, fontWeight: 700, fontSize: 12 }}>{d.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        <div style={{ background: S.card, borderRadius: 18, padding: 22, border: `1px solid ${S.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Rating Distribution</div>
          <div style={{ color: S.muted, fontSize: 12, marginBottom: 14 }}>All surveys combined</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={RATINGS} barSize={26}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: S.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: S.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[5,5,0,0]}>
                {RATINGS.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: S.card, borderRadius: 18, padding: 22, border: `1px solid ${S.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>All Surveys</div>
          {SURVEYS.map((sv, i) => (
            <div key={i} style={{ background: "rgba(99,102,241,0.06)", borderRadius: 10, padding: "10px 12px", border: "1px solid rgba(99,102,241,0.1)", marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: S.text }}>{sv.title}</span>
                <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 10, background: sv.status === "live" ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)", color: sv.status === "live" ? "#34D399" : "#FCD34D", border: `1px solid ${sv.status === "live" ? "rgba(16,185,129,0.3)" : "rgba(245,158,11,0.3)"}` }}>
                  {sv.status === "live" ? "● LIVE" : "◌ DRAFT"}
                </span>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <span style={{ color: S.muted, fontSize: 10 }}>{sv.responses} responses</span>
                <span style={{ color: S.muted, fontSize: 10 }}>{sv.questions} questions</span>
                {sv.avg > 0 && <span style={{ color: "#FBBF24", fontSize: 10 }}>★ {sv.avg}</span>}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: S.card, borderRadius: 18, padding: 22, border: `1px solid ${S.border}` }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Recent Activity</div>
          {ACTIVITY.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 12, borderLeft: i < ACTIVITY.length - 1 ? "2px solid rgba(99,102,241,0.2)" : "2px solid transparent", marginLeft: 8, paddingLeft: 14, position: "relative" }}>
              <div style={{ position: "absolute", left: -7, top: 0, width: 13, height: 13, borderRadius: "50%", background: a.type === "response" ? "#6366F1" : a.type === "milestone" ? "#F59E0B" : "#10B981", border: `2px solid ${S.card}` }} />
              <div>
                <div style={{ color: S.text, fontSize: 11, fontWeight: 600, lineHeight: 1.4 }}>{a.action}</div>
                <div style={{ color: S.muted, fontSize: 10, marginTop: 2 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 24, textAlign: "center", color: S.muted, fontSize: 11 }}>
        SurveyPro Business • {user.name} (@{user.username}) • 2026
      </div>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  if (!user) return <LoginPage onLogin={setUser} />;
  return <Dashboard user={user} onLogout={() => setUser(null)} />;
}