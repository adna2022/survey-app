import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from "recharts";
import { Star, Plus, Trash2, BarChart2, ClipboardList, Home, Settings, ChevronRight, CheckCircle, Eye, Send, X, TrendingUp, Bell, Search, User, ArrowUpRight, Zap } from "lucide-react";

// ─── DESIGN TOKENS ──────────────────────────────────────────────
const T = {
  // Backgrounds
  pageBg: "#F0F4FF",
  white: "#FFFFFF",
  glass: "rgba(255,255,255,0.72)",
  glassBorder: "rgba(255,255,255,0.9)",

  // Brand Gradients
  grad1: "linear-gradient(135deg, #667EEA 0%, #764BA2 100%)",
  grad2: "linear-gradient(135deg, #F093FB 0%, #F5576C 100%)",
  grad3: "linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)",
  grad4: "linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)",
  gradSide: "linear-gradient(180deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)",

  // Text
  textDark: "#1A1A2E",
  textMid: "#4A5568",
  textLight: "#94A3B8",
  textWhite: "#FFFFFF",

  // Accents
  purple: "#667EEA",
  pink: "#F5576C",
  blue: "#4FACFE",
  green: "#43E97B",
  orange: "#F6AD55",
  indigo: "#764BA2",

  // Borders & Shadows
  border: "rgba(102,126,234,0.15)",
  shadow: "0 4px 24px rgba(102,126,234,0.10)",
  shadowHover: "0 8px 40px rgba(102,126,234,0.22)",
  shadowCard: "0 2px 16px rgba(0,0,0,0.07)",
};

// ─── DATA ───────────────────────────────────────────────────────
const INITIAL_SURVEYS = [
  {
    id: 1, title: "Customer Satisfaction Q2", description: "Rate your overall experience",
    status: "active", created: "2026-05-10", responses: 124, color: T.grad1,
    questions: [
      { id: 1, type: "star", text: "Overall satisfaction" },
      { id: 2, type: "choice", text: "How did you hear about us?", options: ["Social Media", "Referral", "Search", "Advertisement"] },
      { id: 3, type: "text", text: "Any additional feedback?" },
    ],
  },
  {
    id: 2, title: "Product Feedback – Launch", description: "Help us improve our newest product",
    status: "active", created: "2026-06-01", responses: 58, color: T.grad2,
    questions: [
      { id: 1, type: "star", text: "Product quality" },
      { id: 2, type: "star", text: "Value for money" },
      { id: 3, type: "choice", text: "Would you recommend us?", options: ["Definitely", "Probably", "Unsure", "No"] },
    ],
  },
  {
    id: 3, title: "Employee NPS Survey", description: "Internal engagement tracker",
    status: "draft", created: "2026-06-12", responses: 0, color: T.grad3,
    questions: [
      { id: 1, type: "star", text: "Work-life balance" },
      { id: 2, type: "star", text: "Team collaboration" },
    ],
  },
];

const STAR_DATA = [
  { rating: "5★", count: 48, fill: "#667EEA" },
  { rating: "4★", count: 36, fill: "#764BA2" },
  { rating: "3★", count: 24, fill: "#F093FB" },
  { rating: "2★", count: 10, fill: "#F5576C" },
  { rating: "1★", count: 6, fill: "#FEB2B2" },
];

const TREND = [
  { day: "Mon", responses: 12, prev: 8 },
  { day: "Tue", responses: 19, prev: 14 },
  { day: "Wed", responses: 8, prev: 11 },
  { day: "Thu", responses: 27, prev: 19 },
  { day: "Fri", responses: 31, prev: 22 },
  { day: "Sat", responses: 14, prev: 16 },
  { day: "Sun", responses: 13, prev: 10 },
];

const PIE_DATA = [
  { name: "Social Media", value: 40, color: "#667EEA" },
  { name: "Referral", value: 28, color: "#F093FB" },
  { name: "Search", value: 22, color: "#4FACFE" },
  { name: "Ad", value: 10, color: "#43E97B" },
];

// ─── STAR COMPONENT ─────────────────────────────────────────────
function StarRating({ value, onChange, size = 26, readOnly = false }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size}
          fill={(hover || value) >= n ? "#F6AD55" : "none"}
          color={(hover || value) >= n ? "#F6AD55" : "#CBD5E0"}
          style={{ cursor: readOnly ? "default" : "pointer", transition: "all 0.15s", filter: (hover || value) >= n ? "drop-shadow(0 0 6px #F6AD5588)" : "none" }}
          onMouseEnter={() => !readOnly && setHover(n)}
          onMouseLeave={() => !readOnly && setHover(0)}
          onClick={() => !readOnly && onChange?.(n)}
        />
      ))}
    </div>
  );
}

// ─── MODAL ──────────────────────────────────────────────────────
function Modal({ title, onClose, children, wide }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(26,26,46,0.55)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: 20
    }}>
      <div style={{
        background: T.white, borderRadius: 24, width: "100%", maxWidth: wide ? 680 : 540,
        maxHeight: "90vh", overflowY: "auto",
        boxShadow: "0 32px 80px rgba(102,126,234,0.25), 0 0 0 1px rgba(102,126,234,0.1)",
      }}>
        {/* Modal Header */}
        <div style={{
          background: T.grad1, borderRadius: "24px 24px 0 0",
          padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 18, letterSpacing: "-0.3px" }}>{title}</span>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10,
            color: "#fff", cursor: "pointer", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <X size={16} />
          </button>
        </div>
        <div style={{ padding: 28 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── STAT CARD ──────────────────────────────────────────────────
function StatCard({ label, value, sub, gradient, icon }) {
  return (
    <div style={{
      background: gradient, borderRadius: 20, padding: 22,
      boxShadow: "0 8px 32px rgba(0,0,0,0.12)", position: "relative", overflow: "hidden"
    }}>
      {/* Decorative circle */}
      <div style={{
        position: "absolute", right: -20, top: -20,
        width: 100, height: 100, borderRadius: "50%",
        background: "rgba(255,255,255,0.12)"
      }} />
      <div style={{
        position: "absolute", right: 10, bottom: -30,
        width: 80, height: 80, borderRadius: "50%",
        background: "rgba(255,255,255,0.08)"
      }} />
      <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
      <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px" }}>{label}</div>
      <div style={{ color: "#fff", fontSize: 34, fontWeight: 900, lineHeight: 1.1, marginTop: 4 }}>{value}</div>
      {sub && <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ─── SURVEY CARD ────────────────────────────────────────────────
function SurveyCard({ survey, onView, onAnalyze }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: T.white, borderRadius: 20, overflow: "hidden",
        boxShadow: hov ? T.shadowHover : T.shadowCard,
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        border: `1px solid ${hov ? "rgba(102,126,234,0.3)" : "rgba(0,0,0,0.05)"}`,
      }}
    >
      {/* Color Banner */}
      <div style={{ background: survey.color, height: 6 }} />

      <div style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ color: T.textDark, fontWeight: 800, fontSize: 15, marginBottom: 4, lineHeight: 1.3 }}>{survey.title}</div>
            <div style={{ color: T.textLight, fontSize: 13 }}>{survey.description}</div>
          </div>
          <span style={{
            background: survey.status === "active" ? "#ECFDF5" : "#FFFBEB",
            color: survey.status === "active" ? "#059669" : "#D97706",
            borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap",
            border: `1px solid ${survey.status === "active" ? "#A7F3D0" : "#FDE68A"}`
          }}>
            {survey.status === "active" ? "● Live" : "◌ Draft"}
          </span>
        </div>

        {/* Stats Row */}
        <div style={{
          display: "flex", gap: 0, background: "#F8FAFF", borderRadius: 12,
          border: "1px solid rgba(102,126,234,0.08)", marginBottom: 16, overflow: "hidden"
        }}>
          {[
            { label: "Responses", val: survey.responses },
            { label: "Questions", val: survey.questions.length },
            { label: "Created", val: survey.created.slice(5) },
          ].map((s, i) => (
            <div key={s.label} style={{
              flex: 1, padding: "10px 0", textAlign: "center",
              borderRight: i < 2 ? "1px solid rgba(102,126,234,0.08)" : "none"
            }}>
              <div style={{ color: T.textDark, fontWeight: 800, fontSize: 18 }}>{s.val}</div>
              <div style={{ color: T.textLight, fontSize: 11, marginTop: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => onView(survey)} style={{
            flex: 1, background: "linear-gradient(135deg, #667EEA, #764BA2)",
            border: "none", borderRadius: 12, color: "#fff", padding: "10px 0",
            cursor: "pointer", fontSize: 13, fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            boxShadow: "0 4px 16px rgba(102,126,234,0.35)"
          }}>
            <Eye size={14} /> Take Survey
          </button>
          <button onClick={() => onAnalyze(survey)} style={{
            flex: 1, background: "#F8FAFF", border: "1px solid rgba(102,126,234,0.2)",
            borderRadius: 12, color: T.purple, padding: "10px 0",
            cursor: "pointer", fontSize: 13, fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6
          }}>
            <BarChart2 size={14} /> Results
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── TAKE SURVEY MODAL ──────────────────────────────────────────
function TakeSurveyModal({ survey, onClose, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => { onSubmit(); onClose(); }, 2000);
  };

  if (submitted) return (
    <Modal title="Response Recorded" onClose={onClose}>
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "linear-gradient(135deg, #43E97B, #38F9D7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 20px", boxShadow: "0 8px 32px rgba(67,233,123,0.4)"
        }}>
          <CheckCircle size={40} color="#fff" />
        </div>
        <div style={{ color: T.textDark, fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Thank you!</div>
        <div style={{ color: T.textMid, fontSize: 15 }}>Your feedback has been recorded successfully.</div>
      </div>
    </Modal>
  );

  const inputBase = {
    width: "100%", background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.15)",
    borderRadius: 12, color: T.textDark, padding: "12px 16px", fontSize: 14,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit", transition: "border-color 0.2s"
  };

  return (
    <Modal title={survey.title} onClose={onClose}>
      <div style={{ color: T.textMid, fontSize: 14, marginBottom: 24, padding: "10px 14px", background: "#F8FAFF", borderRadius: 10 }}>
        {survey.description}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {survey.questions.map((q, i) => (
          <div key={q.id}>
            <div style={{ color: T.textDark, fontWeight: 700, marginBottom: 12, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{
                background: T.grad1, color: "#fff", borderRadius: 8,
                width: 24, height: 24, display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 800, flexShrink: 0
              }}>{i + 1}</span>
              {q.text}
            </div>
            {q.type === "star" && (
              <StarRating value={answers[q.id] || 0} onChange={v => setAnswers(a => ({ ...a, [q.id]: v }))} size={30} />
            )}
            {q.type === "choice" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {q.options.map(opt => (
                  <label key={opt} style={{
                    display: "flex", alignItems: "center", gap: 10, cursor: "pointer",
                    background: answers[q.id] === opt ? "linear-gradient(135deg, #EEF2FF, #F3E8FF)" : "#F8FAFF",
                    border: `1.5px solid ${answers[q.id] === opt ? T.purple : "rgba(102,126,234,0.15)"}`,
                    borderRadius: 12, padding: "11px 14px", transition: "all 0.15s"
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: "50%", border: `2px solid ${answers[q.id] === opt ? T.purple : "#CBD5E0"}`,
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      background: answers[q.id] === opt ? T.purple : "transparent"
                    }}>
                      {answers[q.id] === opt && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />}
                    </div>
                    <input type="radio" name={`q${q.id}`} value={opt}
                      checked={answers[q.id] === opt}
                      onChange={() => setAnswers(a => ({ ...a, [q.id]: opt }))}
                      style={{ display: "none" }} />
                    <span style={{ color: answers[q.id] === opt ? T.purple : T.textMid, fontSize: 13, fontWeight: answers[q.id] === opt ? 700 : 400 }}>{opt}</span>
                  </label>
                ))}
              </div>
            )}
            {q.type === "text" && (
              <textarea value={answers[q.id] || ""} onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                placeholder="Share your thoughts..." rows={3}
                style={{ ...inputBase, resize: "vertical" }} />
            )}
          </div>
        ))}
      </div>
      <button onClick={handleSubmit} style={{
        marginTop: 28, width: "100%", background: T.grad1,
        border: "none", borderRadius: 14, color: "#fff", padding: "15px 0",
        fontSize: 15, fontWeight: 800, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        boxShadow: "0 8px 24px rgba(102,126,234,0.4)", letterSpacing: "-0.2px"
      }}>
        <Send size={16} /> Submit Response
      </button>
    </Modal>
  );
}

// ─── RESULTS MODAL ──────────────────────────────────────────────
function ResultsModal({ survey, onClose }) {
  return (
    <Modal title={`Results — ${survey.title}`} onClose={onClose} wide>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Total Responses", val: survey.responses, color: T.purple },
          { label: "Avg Rating", val: "4.2★", color: "#F6AD55" },
          { label: "Completion", val: "78%", color: "#43E97B" },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, background: "#F8FAFF", borderRadius: 14, padding: "14px 16px",
            border: `1.5px solid rgba(102,126,234,0.10)`, textAlign: "center"
          }}>
            <div style={{ color: s.color, fontSize: 24, fontWeight: 900 }}>{s.val}</div>
            <div style={{ color: T.textLight, fontSize: 11, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ color: T.textDark, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Rating Distribution</div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={STAR_DATA} barSize={36}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,126,234,0.08)" vertical={false} />
            <XAxis dataKey="rating" tick={{ fill: T.textLight, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.textLight, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#fff", border: "1px solid rgba(102,126,234,0.15)", borderRadius: 12, boxShadow: T.shadow }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {STAR_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <div style={{ color: T.textDark, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Traffic Sources</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <PieChart width={160} height={160}>
              <Pie data={PIE_DATA} cx={75} cy={75} innerRadius={44} outerRadius={68} dataKey="value" paddingAngle={4}>
                {PIE_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
            <div style={{ width: "100%", marginTop: 8 }}>
              {PIE_DATA.map(d => (
                <div key={d.name} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                    <span style={{ color: T.textMid, fontSize: 12 }}>{d.name}</span>
                  </div>
                  <span style={{ color: T.textDark, fontWeight: 700, fontSize: 12 }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div style={{ color: T.textDark, fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Weekly Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={TREND}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#667EEA" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#667EEA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,126,234,0.08)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: T.textLight, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.textLight, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#fff", border: "1px solid rgba(102,126,234,0.15)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="responses" stroke={T.purple} strokeWidth={2.5} fill="url(#areaGrad)" dot={{ fill: T.purple, r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Modal>
  );
}

// ─── CREATE SURVEY MODAL ────────────────────────────────────────
function CreateSurveyModal({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([{ id: 1, type: "star", text: "" }]);

  const inputBase = {
    width: "100%", background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.15)",
    borderRadius: 12, color: T.textDark, padding: "12px 16px", fontSize: 14,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit", marginTop: 6
  };

  const addQ = (type) => setQuestions(q => [...q, { id: Date.now(), type, text: "", options: type === "choice" ? ["Option A", "Option B"] : undefined }]);
  const removeQ = (id) => setQuestions(q => q.filter(x => x.id !== id));
  const updateText = (id, text) => setQuestions(q => q.map(x => x.id === id ? { ...x, text } : x));

  const handleCreate = () => {
    if (!title.trim()) return;
    const GRADS = [T.grad1, T.grad2, T.grad3, T.grad4];
    onCreate({ title, description, questions, status: "draft", responses: 0, created: new Date().toISOString().split("T")[0], color: GRADS[Math.floor(Math.random() * 4)] });
    onClose();
  };

  const typeConfig = {
    star: { label: "★ Star Rating", bg: "#FEF9C3", color: "#D97706" },
    choice: { label: "○ Multiple Choice", bg: "#EEF2FF", color: T.purple },
    text: { label: "✎ Open Text", bg: "#F0FDF4", color: "#059669" },
  };

  return (
    <Modal title="Create New Survey" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <label style={{ color: T.textMid, fontSize: 13, fontWeight: 600 }}>Survey Title *</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Customer Satisfaction Q3" style={inputBase} />
        </div>
        <div>
          <label style={{ color: T.textMid, fontSize: 13, fontWeight: 600 }}>Description</label>
          <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description for respondents" style={inputBase} />
        </div>

        <div>
          <label style={{ color: T.textMid, fontSize: 13, fontWeight: 600, display: "block", marginBottom: 10 }}>Questions</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {questions.map((q, i) => (
              <div key={q.id} style={{
                background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.1)",
                borderRadius: 14, padding: 14
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{
                    background: typeConfig[q.type].bg, color: typeConfig[q.type].color,
                    borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 700
                  }}>{typeConfig[q.type].label}</span>
                  {questions.length > 1 && (
                    <button onClick={() => removeQ(q.id)} style={{ background: "none", border: "none", color: T.textLight, cursor: "pointer", padding: 4 }}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
                <input value={q.text} onChange={e => updateText(q.id, e.target.value)}
                  placeholder={`Question ${i + 1}`}
                  style={{ ...inputBase, marginTop: 0, background: "#fff" }} />
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 10 }}>
            {Object.entries(typeConfig).map(([type, cfg]) => (
              <button key={type} onClick={() => addQ(type)} style={{
                background: cfg.bg, border: `1.5px solid ${cfg.color}33`,
                borderRadius: 10, color: cfg.color, padding: "9px 4px",
                cursor: "pointer", fontSize: 11, fontWeight: 700
              }}>
                + {cfg.label}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleCreate} disabled={!title.trim()} style={{
          width: "100%", background: title.trim() ? T.grad1 : "#E2E8F0",
          border: "none", borderRadius: 14, color: title.trim() ? "#fff" : T.textLight,
          padding: "14px 0", fontSize: 15, fontWeight: 800, cursor: title.trim() ? "pointer" : "default",
          boxShadow: title.trim() ? "0 8px 24px rgba(102,126,234,0.35)" : "none", marginTop: 4
        }}>
          Create Survey
        </button>
      </div>
    </Modal>
  );
}

// ─── DASHBOARD ──────────────────────────────────────────────────
function Dashboard({ surveys }) {
  const total = surveys.reduce((s, x) => s + x.responses, 0);
  const active = surveys.filter(s => s.status === "active").length;

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{
        background: T.grad1, borderRadius: 22, padding: "28px 32px", marginBottom: 28,
        boxShadow: "0 12px 40px rgba(102,126,234,0.35)", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", right: -40, top: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
        <div style={{ position: "absolute", right: 60, bottom: -60, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Good morning 👋</div>
        <div style={{ color: "#fff", fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px", marginBottom: 6 }}>
          Welcome to SurveyPro
        </div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>You have <b style={{ color: "#fff" }}>{active} active surveys</b> collecting responses right now.</div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
        <StatCard label="Total Responses" value={total} sub="+12% from last week" gradient={T.grad1} icon="📊" />
        <StatCard label="Active Surveys" value={active} sub={`${surveys.length} surveys total`} gradient={T.grad2} icon="📋" />
        <StatCard label="Avg. Rating" value="4.2★" sub="Across all surveys" gradient={T.grad3} icon="⭐" />
        <StatCard label="Completion Rate" value="78%" sub="+5% improvement" gradient={T.grad4} icon="✅" />
      </div>

      {/* Trend Chart */}
      <div style={{ background: T.white, borderRadius: 20, padding: 22, boxShadow: T.shadowCard, border: "1px solid rgba(102,126,234,0.07)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ color: T.textDark, fontWeight: 800, fontSize: 16 }}>Response Trend</div>
            <div style={{ color: T.textLight, fontSize: 12, marginTop: 2 }}>This week vs last week</div>
          </div>
          <div style={{
            background: "linear-gradient(135deg, #EEF2FF, #F3E8FF)", borderRadius: 10,
            padding: "6px 12px", color: T.purple, fontSize: 12, fontWeight: 700,
            display: "flex", alignItems: "center", gap: 4
          }}>
            <ArrowUpRight size={13} /> +24%
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={TREND}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#667EEA" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#667EEA" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5576C" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#F5576C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,126,234,0.08)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: T.textLight, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.textLight, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#fff", border: "1px solid rgba(102,126,234,0.15)", borderRadius: 12, boxShadow: T.shadow }} />
            <Area type="monotone" dataKey="responses" stroke={T.purple} strokeWidth={2.5} fill="url(#g1)" dot={{ fill: T.purple, r: 3, strokeWidth: 0 }} name="This week" />
            <Area type="monotone" dataKey="prev" stroke="#F5576C" strokeWidth={2} fill="url(#g2)" strokeDasharray="5 3" dot={false} name="Last week" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── ANALYTICS PAGE ─────────────────────────────────────────────
function Analytics() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: T.textDark, fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px" }}>Analytics</div>
        <div style={{ color: T.textLight, fontSize: 14, marginTop: 2 }}>Aggregated insights across all surveys</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: T.white, borderRadius: 20, padding: 22, boxShadow: T.shadowCard, border: "1px solid rgba(102,126,234,0.07)" }}>
          <div style={{ color: T.textDark, fontWeight: 700, marginBottom: 14 }}>Rating Distribution</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={STAR_DATA} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,126,234,0.07)" vertical={false} />
              <XAxis dataKey="rating" tick={{ fill: T.textLight, fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: T.textLight, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#fff", border: "1px solid rgba(102,126,234,0.15)", borderRadius: 12 }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {STAR_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: T.white, borderRadius: 20, padding: 22, boxShadow: T.shadowCard, border: "1px solid rgba(102,126,234,0.07)" }}>
          <div style={{ color: T.textDark, fontWeight: 700, marginBottom: 14 }}>Traffic Sources</div>
          <PieChart width={200} height={160} style={{ margin: "0 auto" }}>
            <Pie data={PIE_DATA} cx={95} cy={75} innerRadius={46} outerRadius={70} dataKey="value" paddingAngle={4}>
              {PIE_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
            </Pie>
          </PieChart>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
            {PIE_DATA.map(d => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <span style={{ color: T.textMid, fontSize: 11 }}>{d.name} <b style={{ color: T.textDark }}>{d.value}%</b></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: T.white, borderRadius: 20, padding: 22, boxShadow: T.shadowCard, border: "1px solid rgba(102,126,234,0.07)" }}>
        <div style={{ color: T.textDark, fontWeight: 700, marginBottom: 14 }}>7-Day Response Volume</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={TREND} barSize={40}>
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#667EEA" />
                <stop offset="100%" stopColor="#764BA2" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(102,126,234,0.07)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: T.textLight, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: T.textLight, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#fff", border: "1px solid rgba(102,126,234,0.15)", borderRadius: 12 }} />
            <Bar dataKey="responses" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [surveys, setSurveys] = useState(INITIAL_SURVEYS);
  const [takingSurvey, setTakingSurvey] = useState(null);
  const [viewingResults, setViewingResults] = useState(null);
  const [creating, setCreating] = useState(false);

  const navItems = [
    { id: "home", icon: <Home size={17} />, label: "Dashboard" },
    { id: "surveys", icon: <ClipboardList size={17} />, label: "Surveys" },
    { id: "analytics", icon: <BarChart2 size={17} />, label: "Analytics" },
    { id: "settings", icon: <Settings size={17} />, label: "Settings" },
  ];

  return (
    <div style={{ background: T.pageBg, minHeight: "100vh", display: "flex", fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}>

      {/* ── SIDEBAR ── */}
      <div style={{
        width: 230, background: T.gradSide, display: "flex", flexDirection: "column",
        padding: "0 0 24px", flexShrink: 0, minHeight: "100vh",
        boxShadow: "4px 0 24px rgba(0,0,0,0.12)"
      }}>
        {/* Logo */}
        <div style={{ padding: "28px 22px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: T.grad1, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, boxShadow: "0 4px 16px rgba(102,126,234,0.4)"
            }}>📝</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: 16, letterSpacing: "-0.3px" }}>SurveyPro</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Business</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "18px 14px", flex: 1 }}>
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", paddingLeft: 8, marginBottom: 10 }}>Menu</div>
          {navItems.map(item => {
            const active = page === item.id;
            return (
              <button key={item.id} onClick={() => setPage(item.id)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10,
                padding: "11px 14px", borderRadius: 12, border: "none", cursor: "pointer",
                background: active ? "rgba(102,126,234,0.25)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.45)",
                fontWeight: active ? 700 : 500, fontSize: 14, marginBottom: 4,
                transition: "all 0.15s", textAlign: "left",
                boxShadow: active ? "inset 0 0 0 1px rgba(102,126,234,0.5)" : "none"
              }}>
                <span style={{ opacity: active ? 1 : 0.7 }}>{item.icon}</span>
                {item.label}
                {active && <ChevronRight size={13} style={{ marginLeft: "auto", opacity: 0.7 }} />}
              </button>
            );
          })}
        </nav>

        {/* Plan Badge */}
        <div style={{ padding: "0 14px" }}>
          <div style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 14, padding: "14px 16px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <Zap size={12} color="#F6AD55" fill="#F6AD55" />
              <span style={{ color: "#F6AD55", fontSize: 11, fontWeight: 800 }}>Free Plan</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginBottom: 8 }}>3 of 5 surveys used</div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ width: "60%", height: "100%", background: "linear-gradient(90deg, #F6AD55, #F093FB)", borderRadius: 2 }} />
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top Bar */}
        <div style={{
          background: T.white, borderBottom: "1px solid rgba(102,126,234,0.08)",
          padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.12)", borderRadius: 12,
            padding: "9px 16px", flex: 1, maxWidth: 340
          }}>
            <Search size={15} color={T.textLight} />
            <input placeholder="Search surveys..." style={{ border: "none", background: "transparent", outline: "none", fontSize: 14, color: T.textDark, fontFamily: "inherit", flex: 1 }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button style={{
              background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.12)", borderRadius: 11,
              width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Bell size={16} color={T.textMid} />
            </button>
            <div style={{
              width: 38, height: 38, borderRadius: 11, background: T.grad1,
              display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
            }}>
              <User size={16} color="#fff" />
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ flex: 1, padding: 28, overflowY: "auto" }}>
          {page === "home" && <Dashboard surveys={surveys} />}

          {page === "surveys" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 }}>
                <div>
                  <div style={{ color: T.textDark, fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px" }}>Surveys</div>
                  <div style={{ color: T.textLight, fontSize: 14, marginTop: 2 }}>{surveys.length} surveys · {surveys.filter(s => s.status === "active").length} active</div>
                </div>
                <button onClick={() => setCreating(true)} style={{
                  background: T.grad1, border: "none", borderRadius: 14, color: "#fff",
                  padding: "12px 20px", fontSize: 14, fontWeight: 800, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                  boxShadow: "0 6px 20px rgba(102,126,234,0.4)"
                }}>
                  <Plus size={16} /> New Survey
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 18 }}>
                {surveys.map(s => (
                  <SurveyCard key={s.id} survey={s} onView={setTakingSurvey} onAnalyze={setViewingResults} />
                ))}
              </div>
            </div>
          )}

          {page === "analytics" && <Analytics />}

          {page === "settings" && (
            <div>
              <div style={{ color: T.textDark, fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px", marginBottom: 4 }}>Settings</div>
              <div style={{ color: T.textLight, fontSize: 14, marginBottom: 24 }}>Manage your account preferences</div>
              {[
                { label: "Business Name", val: "Acme Corp", icon: "🏢" },
                { label: "Contact Email", val: "admin@acmecorp.com", icon: "📧" },
                { label: "Survey Theme", val: "Purple Gradient", icon: "🎨" },
                { label: "Notifications", val: "Email & Push", icon: "🔔" },
              ].map(item => (
                <div key={item.label} style={{
                  background: T.white, border: "1px solid rgba(102,126,234,0.08)", borderRadius: 16,
                  padding: "16px 20px", marginBottom: 10,
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  boxShadow: T.shadowCard
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 22 }}>{item.icon}</div>
                    <div>
                      <div style={{ color: T.textLight, fontSize: 12, fontWeight: 600 }}>{item.label}</div>
                      <div style={{ color: T.textDark, fontWeight: 700, marginTop: 2 }}>{item.val}</div>
                    </div>
                  </div>
                  <button style={{
                    background: "#F8FAFF", border: "1.5px solid rgba(102,126,234,0.15)", borderRadius: 10,
                    color: T.purple, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 700
                  }}>Edit</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── MODALS ── */}
      {creating && <CreateSurveyModal onClose={() => setCreating(false)} onCreate={d => setSurveys(s => [...s, { ...d, id: Date.now() }])} />}
      {takingSurvey && <TakeSurveyModal survey={takingSurvey} onClose={() => setTakingSurvey(null)} onSubmit={() => { setSurveys(s => s.map(x => x.id === takingSurvey.id ? { ...x, responses: x.responses + 1 } : x)); setTakingSurvey(null); }} />}
      {viewingResults && <ResultsModal survey={viewingResults} onClose={() => setViewingResults(null)} />}
    </div>
  );
}
