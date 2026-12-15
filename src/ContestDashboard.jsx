import { useState, useRef, useEffect } from "react";
import { C } from './theme';
import { Analytics } from "./analytics";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxep7IHsPxYZ_-8zUQibcHYSWwMihBmtNO0k0JlZuuJwPTeYvaGoYu6c66lgqS3O91Q/exec";

/* ── VLI SLABS — JULY ───────────────────────────────────────── */
const VLI_SLABS = [
  { min: 20000,  amt: "20K",  pct: "4%"  },
  { min: 50000,  amt: "50K",  pct: "6%"  },
  { min: 75000,  amt: "75K",  pct: "7%"  },
  { min: 100000, amt: "1L",   pct: "8%"  },
  { min: 150000, amt: "1.5L", pct: "10%" },
  { min: 200000, amt: "2L",   pct: "12%" },
  { min: 300000, amt: "3L",   pct: "15%" },
];
const VLI_TOTAL = 300000;

/* ── VLI SLABS — NOV (updated banner: request date 1–30 Nov) ── */
const NOV_VLI_SLABS = [
  { min: 20000,  amt: "20K",  pct: "3%"  },
  { min: 50000,  amt: "50K",  pct: "5%"  },
  { min: 100000, amt: "1L",   pct: "7%"  },
  { min: 150000, amt: "1.5L", pct: "8%"  },
  { min: 200000, amt: "2L",   pct: "10%" },
  { min: 250000, amt: "2.5L", pct: "12%" },
  { min: 300000, amt: "3L",   pct: "15%" },
];

/* ── VLI SLABS — DEC (from Master AW: 3% starts at 25K, 5% at 50K, 7% at 1L, 8% at 1.5L) ── */
const DEC_VLI_SLABS = [
  { min: 25000,  amt: "25K",  pct: "3%"  },
  { min: 50000,  amt: "50K",  pct: "5%"  },
  { min: 100000, amt: "1L",   pct: "7%"  },
  { min: 150000, amt: "1.5L", pct: "8%"  },
  { min: 200000, amt: "2L",   pct: "10%" },
  { min: 250000, amt: "2.5L", pct: "12%" },
  { min: 300000, amt: "3L",   pct: "15%" },
];

/* ── SLABS — JEETO JULY / SEP ────────────────────────────────── */
const SLABS = [
  { min: 75000,   amt: "75K",  reward: "Rs.1K Cash"    },
  { min: 100000,  amt: "1L",   reward: "Rs.4K Cash"    },
  { min: 200000,  amt: "2L",   reward: "Rs.15K Cash"   },
  { min: 300000,  amt: "3L",   reward: "Goa 1 Pax"     },
  { min: 450000,  amt: "4.5L", reward: "Thailand 1 Pax"},
];
const JEETO_TOTAL = 450000;

/* ── SLABS — OCT MAHOTSAV ────────────────────────────────────── */
const OCT_SLABS = [
  { min: 75000,   amt: "75K",  reward: "Rs.1K Cash"    },
  { min: 100000,  amt: "1L",   reward: "Rs.4K Cash"    },
  { min: 200000,  amt: "2L",   reward: "Rs.15K Cash"   },
  { min: 300000,  amt: "3L",   reward: "Goa 1 Pax"     },
  { min: 450000,  amt: "4.5L", reward: "Malaysia 1 Pax"},
];
const OCT_TOTAL = 450000;

/* ── SLABS — NOV MAHOTSAV (per Nov creative: request date 1–30 Nov) ── */
const NOV_SLABS = [
  { min: 75000,   amt: "75K",  reward: "Rs.1K Cash"    },
  { min: 100000,  amt: "1L",   reward: "Rs.3K Cash"    },
  { min: 200000,  amt: "2L",   reward: "Rs.10K Cash"   },
  { min: 350000,  amt: "3.5L", reward: "Goa 1 Pax"     },
  { min: 450000,  amt: "4.5L", reward: "Malaysia 1 Pax"},
];
const NOV_TOTAL = 450000;

/* ── SLABS — 4 MAHINE MEIN DUBAI (DJFM: payment 1 Dec'26–31 Mar'27, booking till 10 Apr'27) ──
   Cumulative over 4 months; one reward per partner (highest slab). Port counted at 50%. */
const DUBAI_SLABS = [
  { min: 100000,  amt: "1L",   reward: "Rs.1K Reward",     short: "1K" },
  { min: 200000,  amt: "2L",   reward: "Rs.5K Reward",     short: "5K" },
  { min: 300000,  amt: "3L",   reward: "Rs.10K Reward",    short: "10K" },
  { min: 450000,  amt: "4.5L", reward: "Rs.20K Reward",    short: "20K" },
  { min: 600000,  amt: "6L",   reward: "Goa Trip 1 Pax",      short: "Goa", pax: "1 Pax" },
  { min: 900000,  amt: "9L",   reward: "Malaysia Trip 1 Pax", short: "Malaysia", pax: "1 Pax" },
  { min: 1100000, amt: "11L",  reward: "Dubai Trip 1 Pax",    short: "Dubai", pax: "1 Pax" },
  { min: 1500000, amt: "15L",  reward: "Malaysia Trip 2 Pax", short: "Malaysia", pax: "2 Pax", noMarker: true },
  { min: 1800000, amt: "18L",  reward: "Dubai Trip 2 Pax",    short: "Dubai", pax: "2 Pax" },
];



/* ── CARD THEMES (match the home-screen banners) ───────────── */
const DUBAI_THEME = {
  header: "linear-gradient(135deg, #52178B 0%, #6B21A8 100%)",
  title: "#FFFFFF", sub: "rgba(255,255,255,0.78)", chevron: "#FCD34D",
  badgeBg: "linear-gradient(135deg, #FDE68A 0%, #F59E0B 100%)", badgeColor: "#3B0764",
  border: "#E9D5FF",
};
const VLI_THEME = {
  header: "linear-gradient(135deg, #E8272A 0%, #B91C1C 100%)",
  title: "#FFFFFF", sub: "rgba(255,255,255,0.82)", chevron: "#FFFFFF",
  badgeBg: "#FFFFFF", badgeColor: "#C02023",
  border: "#FECACA",
};
const PURPLE = "#6B21A8", PURPLE_LIGHT = "#F5F0FF", GOLD = "#B7791F";

/* ── HELPERS ─────────────────────────────────────────────────── */
function parseLakh(val) {
  if (!val && val !== 0) return 0;
  return (parseFloat(String(val).replace(/[^\d.]/g, "")) || 0) * 100000;
}
function parseRaw(val) {
  if (!val && val !== 0) return 0;
  return parseFloat(String(val).replace(/[^\d.]/g, "")) || 0;
}
function fmtL(n) {
  if (n >= 100000) return "Rs." + (n / 100000).toFixed(2).replace(/\.?0+$/, "") + "L";
  if (n >= 1000)   return "Rs." + (n / 1000).toFixed(1).replace(/\.?0+$/, "") + "K";
  return "Rs." + Math.round(n);
}
// Always show in lakhs with exactly 2 decimal places — for leaderboard
function fmtLakhFixed(n) {
  return (n / 100000).toFixed(2) + "L";
}
function getSlabReward(bookedLakhs) {
  const n = bookedLakhs * 100000;
  if (n >= 450000) return "Thailand 1 Pax";
  if (n >= 300000) return "Goa 1 Pax";
  if (n >= 200000) return "Rs.15K Cash";
  if (n >= 100000) return "Rs.4K Cash";
  if (n >= 75000)  return "Rs.1K Cash";
  return null;
}
function getSlabInfo(premium, slabs) {
  let cur = null, nxt = null;
  for (let i = slabs.length - 1; i >= 0; i--) {
    if (premium >= slabs[i].min) { cur = slabs[i]; nxt = slabs[i + 1] || null; break; }
  }
  if (!cur) nxt = slabs[0];
  return { cur, nxt };
}

/* ── MILESTONE BAR — evenly spaced markers, fill interpolated between slabs ── */
function MilestoneBar({ value, slabs, label, color = C.red, achColor = C.green, trackColor = "#E8ECF4" }) {
  const n = slabs.length;
  const pos = i => ((i + 1) / (n + 0.5)) * 100;
  let fill = 0;
  if (value >= slabs[n - 1].min) fill = 100;
  else if (value < slabs[0].min) fill = (Math.max(0, value) / slabs[0].min) * pos(0);
  else {
    for (let i = 0; i < n - 1; i++) {
      if (value < slabs[i + 1].min) {
        fill = pos(i) + ((value - slabs[i].min) / (slabs[i + 1].min - slabs[i].min)) * (pos(i + 1) - pos(i));
        break;
      }
    }
  }
  const w = 100 / (n + 0.5);
  const hasPax = slabs.some(s => s.pax);
  return (
    <div style={{ marginBottom: "12px" }}>
      <div style={{ position: "relative", height: "8px", background: trackColor, borderRadius: "99px" }}>
        <div style={{ height: "100%", width: fill + "%", background: color, borderRadius: "99px", transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
        {slabs.map((s, i) => i < n - 1 && (
          <div key={i} style={{ position: "absolute", top: "1px", left: pos(i) + "%", width: "6px", height: "6px", marginLeft: "-3px", borderRadius: "50%", background: value >= s.min ? "#fff" : "#C9D1E0" }} />
        ))}
      </div>
      <div style={{ position: "relative", height: hasPax ? "36px" : "26px", marginTop: "5px" }}>
        {slabs.map((s, i) => {
          const ach = value >= s.min;
          return (
            <div key={i} style={{ position: "absolute", left: (pos(i) - w / 2) + "%", width: w + "%", textAlign: "center", lineHeight: 1.15, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: "8.5px", fontWeight: 600, letterSpacing: "-0.2px", color: ach ? achColor : C.muted }}>{label(s)}</div>
              {hasPax && <div style={{ fontSize: "8.5px", fontWeight: 600, letterSpacing: "-0.2px", color: ach ? achColor : C.muted }}>{s.pax || "\u00A0"}</div>}
              <div style={{ fontSize: "8px", fontWeight: 500, color: C.hint, marginTop: "1px" }}>{s.amt}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── PROGRESS BAR ────────────────────────────────────────────── */
function ProgressBar({ value, total, color = C.red, trackColor = "#E8ECF4" }) {
  const pct = Math.min(100, (value / total) * 100);
  return (
    <div style={{ height: "8px", background: trackColor, borderRadius: "99px", overflow: "hidden" }}>
      <div style={{ height: "100%", width: pct + "%", background: color, borderRadius: "99px",
        transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
    </div>
  );
}

/* ── SECTION HEADER ──────────────────────────────────────────── */
function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "10px", marginTop: "20px" }}>
      <div style={{ fontSize: "14px", fontWeight: 700, color: C.text }}>{title}</div>
      {subtitle && <div style={{ fontSize: "11px", color: C.muted, marginTop: "2px" }}>{subtitle}</div>}
    </div>
  );
}

/* ── STAT TILE ───────────────────────────────────────────────── */
function StatTile({ label, value, valueColor = C.text }) {
  return (
    <div style={{ background: C.bg, borderRadius: C.radiusSm, padding: "12px", textAlign: "center" }}>
      <div style={{ fontSize: "10px", color: C.muted, fontWeight: 600, textTransform: "uppercase",
        letterSpacing: "0.05em", marginBottom: "5px" }}>{label}</div>
      <div style={{ fontSize: "20px", fontWeight: 700, color: valueColor }}>{value}</div>
    </div>
  );
}

/* ── LEADERBOARD OVERLAY ─────────────────────────────────────── */
function LeaderboardOverlay({ title, subtitle, entries, loading, myGid, onClose,
  valueKey="booked", valueLabel="Net Booked", formatValue, extraKey, extraLabel, formatExtra }) {
  const top = entries[0]?.[valueKey] || 1;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: C.bg,
      fontFamily: C.font, display: "flex", flexDirection: "column",
      maxWidth: "480px", margin: "0 auto" }}>

      {/* Header */}
      <div style={{ background: C.card, padding: "16px 16px 14px",
        borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={onClose}
            style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: "50%",
              width: "32px", height: "32px", cursor: "pointer", display: "flex",
              alignItems: "center", justifyContent: "center", flexShrink: 0,
              WebkitTapHighlightColor: "transparent" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M11 6L5 12L11 18" stroke={C.text} strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: C.text }}>{title}</div>
            <div style={{ fontSize: "11px", color: C.muted, marginTop: "1px" }}>{subtitle}</div>
          </div>
        </div>
      </div>

      {/* Column headers */}
      {!loading && entries.length > 0 && (
        <div style={{ display: "flex", alignItems: "center", gap: "10px",
          padding: "8px 16px", background: C.card,
          borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
          <div style={{ width: "26px", flexShrink: 0 }} />
          <div style={{ flex: 1, fontSize: "10px", fontWeight: 600, color: C.muted,
            textTransform: "uppercase", letterSpacing: "0.05em" }}>GID</div>
          {extraKey && (
            <div style={{ fontSize: "10px", fontWeight: 600, color: C.muted,
              textTransform: "uppercase", letterSpacing: "0.05em", minWidth: "60px",
              textAlign: "right" }}>{extraLabel}</div>
          )}
          <div style={{ fontSize: "10px", fontWeight: 600, color: C.muted,
            textTransform: "uppercase", letterSpacing: "0.05em", minWidth: "60px",
            textAlign: "right" }}>{valueLabel}</div>
        </div>
      )}

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>

        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[...Array(10)].map((_, i) => (
              <div key={i} style={{ height: "52px", background: C.card, borderRadius: C.radiusSm,
                animation: "pulse 1.2s ease infinite" }} />
            ))}
          </div>
        )}

        {!loading && entries.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 20px",
            fontSize: "13px", color: C.muted }}>
            No data available yet
          </div>
        )}

        {!loading && entries.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {entries.map((entry, i) => {
              const isMe = myGid && entry.gid === myGid.toUpperCase().trim();
              const val  = entry[valueKey] || 0;
              const barPct = Math.min(100, (val / top) * 100);
              const medals = ["🥇", "🥈", "🥉"];
              return (
                <div key={entry.gid} style={{
                  background: isMe ? C.redLight : C.card,
                  border: `1px solid ${isMe ? "#FECACA" : C.border}`,
                  borderRadius: C.radiusSm, padding: "10px 12px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                    {/* Rank */}
                    <div style={{ width: "26px", textAlign: "center", flexShrink: 0 }}>
                      {i < 3
                        ? <span style={{ fontSize: "18px" }}>{medals[i]}</span>
                        : <span style={{ fontSize: "12px", fontWeight: 700,
                            color: isMe ? C.red : C.muted }}>#{i + 1}</span>
                      }
                    </div>
                    {/* GID */}
                    <div style={{ flex: 1, fontSize: "13px", fontWeight: isMe ? 700 : 600,
                      color: isMe ? C.red : C.text }}>
                      {entry.gid}
                      {isMe && (
                        <span style={{ marginLeft: "6px", fontSize: "9px", fontWeight: 700,
                          background: C.red, color: "#fff", borderRadius: "4px",
                          padding: "2px 5px" }}>You</span>
                      )}
                    </div>
                    {/* Reward slab badge */}
                    {valueKey === "booked" && (() => {
                      const reward = getSlabReward(val);
                      if (!reward) return null;
                      const isTrip = reward.includes("Thailand") || reward.includes("Goa");
                      return (
                        <span style={{ fontSize: "9px", fontWeight: 700,
                          background: isTrip ? "#FEF3C7" : C.greenLight,
                          color: isTrip ? "#92400E" : C.green,
                          border: `1px solid ${isTrip ? "#FCD34D" : "#86EFAC"}`,
                          borderRadius: "99px", padding: "2px 7px", flexShrink: 0 }}>
                          {reward}
                        </span>
                      );
                    })()}
                    {/* Extra column (e.g. VLI Amount) */}
                    {extraKey && (
                      <div style={{ fontSize: "12px", fontWeight: 600, color: C.muted,
                        minWidth: "60px", textAlign: "right" }}>
                        {formatExtra(entry[extraKey] || 0)}
                      </div>
                    )}
                    {/* Primary value — use lakh format */}
                    <div style={{ fontSize: "13px", fontWeight: 700,
                      color: isMe ? C.red : C.text, minWidth: "52px", textAlign: "right" }}>
                      {valueKey === "booked"
                        ? fmtLakhFixed(val * 100000)
                        : formatValue(val)}
                    </div>
                  </div>
                  {/* Bar */}
                  <div style={{ height: "4px", background: C.border, borderRadius: "99px",
                    overflow: "hidden", marginLeft: "36px" }}>
                    <div style={{ height: "100%", background: isMe ? C.red : C.blue,
                      borderRadius: "99px", width: barPct + "%",
                      transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ textAlign: "center", fontSize: "10px", color: C.hint,
          marginTop: "16px", paddingBottom: "8px" }}>
          Updates daily · {valueLabel}
        </div>
      </div>
    </div>
  );
}

/* ── MAIN ────────────────────────────────────────────────────── */
export default function ContestDashboard() {
  const [gid,            setGid]            = useState("");
  const [loading,        setLoading]        = useState(false);
  const [error,          setError]          = useState("");
  const [data,           setData]           = useState(null);
  const [cachedGid,      setCachedGid]      = useState("");
  const [leaderboard,    setLeaderboard]    = useState([]);
  const [lbLoading,      setLbLoading]      = useState(false);
  const [augustLeaderboard,    setAugustLeaderboard]    = useState([]);
  const [vliLeaderboard,       setVliLeaderboard]       = useState([]);
  const [goldLeaderboard,      setGoldLeaderboard]      = useState([]);
  const [multiyearLeaderboard, setMultiyearLeaderboard] = useState([]);
  const [showAugLb,     setShowAugLb]     = useState(false);
  const [showVliLb,     setShowVliLb]     = useState(false);
  const [showGoldLb,    setShowGoldLb]    = useState(false);
  const [showMultiyLb,  setShowMultiyLb]  = useState(false);
  const [expandedPast,   setExpandedPast]   = useState(null);
  const [showPast,       setShowPast]       = useState(false);
  const [expandedContest, setExpandedContest] = useState(null);
  const [activeContests, setActiveContests] = useState([]);
  const [pastContests,   setPastContests]   = useState([]); // "vli" | "second" | null
  const inputRef = useRef(null);

  /* ── LOAD CACHED GID ── */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hpt_last_gid");
      if (saved) { setGid(saved); setCachedGid(saved); }
    } catch (e) {}
  }, []);

  /* ── FETCH LEADERBOARDS + CONTESTS CONFIG ── */
  useEffect(() => {
    // Load cached data instantly
    try {
      const cached = JSON.parse(localStorage.getItem("hpt_lb_cache") || "{}");
      if (cached.augustLeaderboard)    setAugustLeaderboard(cached.augustLeaderboard);
      if (cached.vliLeaderboard)       setVliLeaderboard(cached.vliLeaderboard);
      if (cached.goldLeaderboard)      setGoldLeaderboard(cached.goldLeaderboard);
      if (cached.multiyearLeaderboard) setMultiyearLeaderboard(cached.multiyearLeaderboard);
      if (cached.activeContests) setActiveContests(cached.activeContests);
      if (cached.pastContests)   setPastContests(cached.pastContests);
    } catch (e) {}

    setLbLoading(true);
    fetch(`${APPS_SCRIPT_URL}?action=init`)
      .then(r => r.json())
      .then(d => {
        if (d.augustLeaderboard)    setAugustLeaderboard(d.augustLeaderboard);
        if (d.vliLeaderboard)       setVliLeaderboard(d.vliLeaderboard);
        if (d.goldLeaderboard)      setGoldLeaderboard(d.goldLeaderboard);
        if (d.multiyearLeaderboard) setMultiyearLeaderboard(d.multiyearLeaderboard);
        if (d.contests) {
          setActiveContests(d.contests.active || []);
          setPastContests(d.contests.past || []);
        }
        try {
          localStorage.setItem("hpt_lb_cache", JSON.stringify({
            augustLeaderboard:    d.augustLeaderboard    || [],
            vliLeaderboard:       d.vliLeaderboard       || [],
            goldLeaderboard:      d.goldLeaderboard      || [],
            multiyearLeaderboard: d.multiyearLeaderboard || [],
            activeContests:       d.contests?.active     || [],
            pastContests:         d.contests?.past       || [],
          }));
        } catch (e) {}
      })
      .catch(() => {})
      .finally(() => setLbLoading(false));
  }, []);

  async function lookup() {
    const q = gid.trim().toUpperCase();
    if (!q) { setError("Please enter your GID or GCD code."); return; }
    setLoading(true); setError(""); setData(null);
    Analytics.gidLookup(q);
    try {
      const resp = await fetch(`${APPS_SCRIPT_URL}?gid=${encodeURIComponent(q)}`);
      if (!resp.ok) throw new Error("network");
      const json = await resp.json();
      if (json.error) {
        setError(`"${q}" not found in contest data. Check your GID code or contact your manager.`);
        setLoading(false); return;
      }
      try { localStorage.setItem("hpt_last_gid", q); setCachedGid(q); } catch (e) {}
      setData(json);
    } catch (e) {
      setError("Network error — check your connection and try again.");
    }
    setLoading(false);
  }

  function clearGid() {
    setGid(""); setData(null); setError(""); setCachedGid("");
    try { localStorage.removeItem("hpt_last_gid"); } catch (e) {}
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  const sourced   = data ? parseLakh(data["net sourced premium"] || 0) : 0;
  const booked    = data ? parseLakh(data["net booked premium"]  || 0) : 0;
  const offer     = data ? (data["offer"] || "") : "";
  const gidCode   = data ? (data["gid"] || gid.toUpperCase()) : "";

  // July — Jeeto July
  const jeetoSourced = data ? parseRaw(data["jeeto sourced"] || 0) : 0;
  const jeetoBooked  = data ? parseRaw(data["jeeto booked"]  || 0) : 0;
  const { cur: tCur, nxt: tNxt } = getSlabInfo(jeetoBooked, SLABS);
  const showJeeto = data !== null;

  // August — Jeeto August
  const augustSourced = data ? parseRaw(data["august sourced"] || 0) : 0;
  const augustBooked  = data ? parseRaw(data["august booked"]  || 0) : 0;
  const { cur: aCur, nxt: aNxt } = getSlabInfo(augustBooked, SLABS);


  // Second NoP (Aug)
  const secondNop    = data ? Math.round(parseRaw(data["second nop"]     || 0)) : 0;

  // July — VLI July (from Jeeto July Summary cols E, F, G)
  const vliPremJul = data ? parseRaw(data["vli premium jul"] || 0) : 0;
  const vliPctJul  = data ? parseRaw(data["vli % jul"]       || 0) : 0;
  const vliAmtJul  = data ? parseRaw(data["vli amount jul"]  || 0) : 0;
  const vliPctDisplay = vliPctJul > 0 ? (vliPctJul * 100).toFixed(0) + "%" : "0%";
  const { cur: vCur, nxt: vNxt } = getSlabInfo(vliPremJul, VLI_SLABS);

  // October — Oct Mahotsav
  const octSourced = data ? parseRaw(data["oct sourced"] || 0) : 0;
  const octBooked  = data ? parseRaw(data["oct booked"]  || 0) : 0;
  const { cur: oCur, nxt: oNxt } = getSlabInfo(octBooked, OCT_SLABS);

  // October VLI
  const vliPremOct = data ? parseRaw(data["vli premium oct"] || 0) : 0;
  const vliPctOct  = data ? parseRaw(data["vli % oct"]       || 0) : 0;
  const vliAmtOct  = data ? parseRaw(data["vli amount oct"]  || 0) : 0;
  const vliPctDisplayOct = vliPctOct > 0 ? (vliPctOct * 100).toFixed(0) + "%" : "0%";
  const { cur: vCurOct, nxt: vNxtOct } = getSlabInfo(vliPremOct, VLI_SLABS);

  // October Second NoP
  const secondNopOct = data ? Math.round(parseRaw(data["second nop oct"] || 0)) : 0;

  // October Online Health Booking Contest
  const onlineOct = data ? (parseRaw(data["online oct"] || 0) > 0 ? 1 : 0) : 0; // sheet holds reward (500), not a count

  // November — Nov Mahotsav
  const novSourced = data ? parseRaw(data["nov sourced"] || 0) : 0;
  const novBooked  = data ? parseRaw(data["nov booked"]  || 0) : 0;
  const { cur: nCur, nxt: nNxt } = getSlabInfo(novBooked, NOV_SLABS);

  // 4 Mahine Mein Dubai (Dec–Mar) — Master AS sourced, AT booked (weighted), AU offer text
  const dubaiSourced = data ? parseRaw(data["dubai sourced"] || 0) : 0;
  const dubaiBooked  = data ? parseRaw(data["dubai booked"]  || 0) : 0;
  const dubaiOfferRaw = data ? String(data["dubai offer"] || "").trim() : "";
  const dubaiOffer = /[a-z0-9]/i.test(dubaiOfferRaw) && dubaiOfferRaw !== "0" ? dubaiOfferRaw : "";
  const { cur: dCur, nxt: dNxt } = getSlabInfo(dubaiBooked, DUBAI_SLABS);

  // November VLI
  const vliPremNov = data ? parseRaw(data["vli premium nov"] || 0) : 0;
  const vliPctNov  = data ? parseRaw(data["vli % nov"]       || 0) : 0;
  const vliAmtNov  = data ? parseRaw(data["vli amount nov"]  || 0) : 0;
  const vliPctDisplayNov = vliPctNov > 0 ? (vliPctNov * 100).toFixed(0) + "%" : "0%";
  const { cur: vCurNov, nxt: vNxtNov } = getSlabInfo(vliPremNov, NOV_VLI_SLABS);

  // December VLI — Master AV premium, AW %, AX amount (same slabs as Nov)
  const vliPremDec = data ? parseRaw(data["vli premium dec"] || 0) : 0;
  const vliPctDecRaw = data ? parseRaw(data["vli % dec"]     || 0) : 0;
  const vliPctDec  = vliPctDecRaw > 1 ? vliPctDecRaw / 100 : vliPctDecRaw; // accept 0.03 or 3
  const vliAmtDec  = data ? parseRaw(data["vli amount dec"]  || 0) : 0;
  const vliPctDisplayDec = vliPctDec > 0 ? (vliPctDec * 100).toFixed(0) + "%" : "0%";
  const { cur: vCurDec, nxt: vNxtDec } = getSlabInfo(vliPremDec, DEC_VLI_SLABS);

  // November Online Health Booking Contest (sheet holds the reward, Rs.500 max, not a count)
  const onlineNov = data ? (parseRaw(data["online nov"] || 0) > 0 ? 1 : 0) : 0;

  // Online Policy Contest
  const onlineReward    = data ? parseRaw(data["online reward"] || 0) : 0;

  // Multi Year Dhamaka
  const multiyearReward = data ? parseRaw(data["multiyear reward"] || 0) : 0;
  const multiyearNop    = multiyearReward > 0 ? Math.round(multiyearReward / 2000) : 0;

  // July — Gold Jackpot
  const goldBooked  = data ? parseRaw(data["gold booked"]  || 0) : 0;
  const goldSourced = data ? parseRaw(data["gold sourced"] || 0) : 0;
  const GOLD_SLABS = [
    { min: 800000,  reward: "Gold Voucher Rs.65,000"  },
    { min: 1200000, reward: "Gold Voucher Rs.1,30,000" },
  ];
  const { cur: gCur, nxt: gNxt } = getSlabInfo(goldBooked, GOLD_SLABS);
  const GOLD_TOTAL = 1200000;


  return (
    <div style={{ fontFamily: C.font }}>

      {/* ── LEADERBOARD OVERLAYS ── */}
      {showAugLb && (
        <LeaderboardOverlay
          title="Jeeto August Leaderboard"
          subtitle="Top 10 · Offer Earned"
          entries={augustLeaderboard}
          loading={lbLoading}
          myGid={gidCode || gid}
          valueKey="value"
          valueLabel="Offer"
          formatValue={v => v ? String(v) : "—"}
          extraKey="extra"
          extraLabel="Net Booked"
          formatExtra={v => fmtL(v)}
          onClose={() => setShowAugLb(false)}
        />
      )}
      {showVliLb && (
        <LeaderboardOverlay
          title="VLI Leaderboard"
          subtitle="Top 10 · VLI Amount · Aug 2026"
          entries={vliLeaderboard}
          loading={lbLoading}
          myGid={gidCode || gid}
          valueKey="value"
          valueLabel="VLI Amount"
          formatValue={v => "Rs." + Math.round(v).toLocaleString("en-IN")}
          onClose={() => setShowVliLb(false)}
        />
      )}
      {showGoldLb && (
        <LeaderboardOverlay
          title="Gold Jackpot Leaderboard"
          subtitle="Top 10 · Gold Reward Earned"
          entries={goldLeaderboard}
          loading={lbLoading}
          myGid={gidCode || gid}
          valueKey="value"
          valueLabel="Reward"
          formatValue={v => v ? String(v) : "—"}
          extraKey="extra"
          extraLabel="Net Booked"
          formatExtra={v => fmtL(v)}
          onClose={() => setShowGoldLb(false)}
        />
      )}
      {showMultiyLb && (
        <LeaderboardOverlay
          title="Multi Year Dhamaka Leaderboard"
          subtitle="Top 10 · Reward Earned"
          entries={multiyearLeaderboard}
          loading={lbLoading}
          myGid={gidCode || gid}
          valueKey="value"
          valueLabel="Reward"
          formatValue={v => "Rs." + Math.round(v).toLocaleString("en-IN")}
          onClose={() => setShowMultiyLb(false)}
        />
      )}

      {/* PAGE HEADER */}
      <div style={{ background: C.card, padding: "20px 16px 16px", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontSize: "21px", fontWeight: 700, color: C.red }}>Contest Achievement</div>
        <div style={{ fontSize: "13px", color: C.muted, marginTop: "2px" }}>Enter your GID to view live progress</div>
      </div>

      <div style={{ padding: "16px" }}>

        {/* GID SEARCH */}
        <div style={{ background: C.card, borderRadius: C.radius, padding: "16px",
          boxShadow: C.shadow, marginBottom: "4px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
            marginBottom: "10px" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, color: C.muted,
              textTransform: "uppercase", letterSpacing: "0.05em" }}>GID / GCD Code</div>
            {cachedGid && !data && (
              <div style={{ fontSize: "11px", color: C.blue, cursor: "pointer" }}
                onClick={() => { setGid(cachedGid); }}>
                Use last: {cachedGid}
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <input ref={inputRef} value={gid}
              onChange={e => setGid(e.target.value.toUpperCase())}
              onKeyDown={e => e.key === "Enter" && lookup()}
              placeholder="e.g. GID173676"
              style={{ flex: 1, minWidth: 0, padding: "12px 14px", borderRadius: C.radiusSm,
                border: `1.5px solid ${error ? C.red : C.border}`, background: C.bg,
                fontSize: "15px", color: C.text, fontWeight: 600, outline: "none",
                letterSpacing: "1px", fontFamily: C.font }}/>
            <button onClick={lookup}
              style={{ background: C.red, border: "none", borderRadius: C.radiusSm,
                color: "#fff", fontFamily: C.font, fontWeight: 600, fontSize: "14px",
                padding: "12px 20px", cursor: "pointer", whiteSpace: "nowrap",
                opacity: loading ? 0.7 : 1 }}>
              {loading ? "..." : "Check"}
            </button>
          </div>
          {error && (
            <div style={{ marginTop: "10px", padding: "10px 12px", background: C.redLight,
              borderRadius: C.radiusXs, fontSize: "12px", color: C.red, lineHeight: 1.5 }}>
              {error}
            </div>
          )}
          {/* Show change option when data is loaded */}
          {data && (
            <div style={{ marginTop: "10px", display: "flex", alignItems: "center",
              justifyContent: "space-between" }}>
              <div style={{ fontSize: "12px", color: C.muted }}>
                Viewing <strong style={{ color: C.text }}>{gid}</strong>
              </div>
              <div onClick={clearGid}
                style={{ fontSize: "12px", color: C.blue, cursor: "pointer", fontWeight: 600 }}>
                Change
              </div>
            </div>
          )}
        </div>

        {/* LOADING SKELETON */}
        {loading && (
          <div style={{ marginTop: "12px" }}>
            {[80, 60, 90].map((w, i) => (
              <div key={i} style={{ background: C.card, borderRadius: C.radius,
                padding: "16px", marginBottom: "8px", boxShadow: C.shadow }}>
                <div style={{ height: "12px", width: w + "%", background: C.border,
                  borderRadius: "4px", marginBottom: "10px", animation: "pulse 1.2s ease infinite" }} />
                <div style={{ height: "8px", width: "50%", background: C.border,
                  borderRadius: "4px", animation: "pulse 1.2s ease infinite" }} />
              </div>
            ))}
          </div>
        )}

        {/* EMPTY STATE — data loaded but no contest activity yet */}
        {data && !loading && !showJeeto && (
          <div style={{ background: C.card, borderRadius: C.radius, padding: "32px 20px",
            marginTop: "12px", boxShadow: C.shadow, textAlign: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: C.redLight,
              margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill={C.redLight} stroke={C.red} strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ fontSize: "16px", fontWeight: 700, color: C.text, marginBottom: "8px" }}>
              Start your journey
            </div>
            <div style={{ fontSize: "13px", color: C.muted, lineHeight: 1.6, marginBottom: "16px" }}>
              No contest activity recorded yet for {gid}. Book your first policy to start tracking milestones.
            </div>
            <div style={{ background: C.bg, borderRadius: C.radiusSm, padding: "12px",
              fontSize: "12px", color: C.muted, lineHeight: 1.5 }}>
              Data refreshes daily at 6 AM. Recent bookings may take up to 24 hours to appear.
            </div>
          </div>
        )}

        {/* RESULT */}
        {data && !loading && (
          <>
            {/* Partner card */}
            <div style={{ background: C.card, borderRadius: C.radius, padding: "14px 16px",
              marginTop: "12px", boxShadow: C.shadow, display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: C.redLight,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px",
                fontWeight: 700, color: C.red, flexShrink: 0 }}>
                {gidCode.replace(/[^a-zA-Z]/g, "").charAt(0) || "P"}
              </div>
              <div>
                <div style={{ fontSize: "16px", fontWeight: 700, color: C.text }}>{gidCode}</div>
                {offer && <div style={{ fontSize: "12px", color: C.muted, marginTop: "2px" }}>{offer}</div>}
              </div>
            </div>

            {/* ── ACTIVE CONTESTS HEADER ── */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "12px", marginBottom: "4px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: C.green,
                boxShadow: "0 0 0 3px rgba(22,163,74,0.2)", flexShrink: 0 }} />
              <div style={{ fontSize: "12px", fontWeight: 700, color: C.green,
                textTransform: "uppercase", letterSpacing: "0.08em" }}>Active Contests</div>
            </div>

            {/* ── ACCORDION HELPER ── */}
            {data && (() => {
            const PAST_KEYS = ["nov-mahotsav", "vli-nov", "online-nov", "oct-mahotsav", "vli-oct", "second-nop-oct", "online-oct"];
            const allContests = [{
              key: "dubai-djfm",
              theme: DUBAI_THEME,
              title: "4 Mahine Mein Dubai",
              period: "Payment 1 Dec'26–31 Mar'27 · Booking till 10 Apr'27",
              badge: dubaiOffer || (dCur ? dCur.reward : dubaiBooked > 0 ? fmtL(dubaiBooked) + " counted" : "No bookings yet"),
              badgeColor: dubaiOffer || dCur ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="Counted Premium" value={fmtL(dubaiBooked)} valueColor={PURPLE} />
                    <StatTile label="Net Sourced Premium" value={fmtL(dubaiSourced)} valueColor={C.muted} />
                  </div>
                  <MilestoneBar value={dubaiBooked} slabs={DUBAI_SLABS.filter(s => !s.noMarker)} label={s => s.short} color="linear-gradient(90deg, #6B21A8, #F59E0B)" achColor={GOLD} />
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: dNxt ? PURPLE_LIGHT : C.greenLight, border: `1px solid ${dNxt ? "#E9D5FF" : "#86EFAC"}`, fontSize: "12px", color: dNxt ? PURPLE : C.green }}>
                    {dCur ? dNxt ? <>Unlocked <strong>{dCur.reward}</strong> — Book <strong>{fmtL(dNxt.min - dubaiBooked)} more</strong> for {dNxt.reward}</> : <strong>Top slab — Dubai Trip 2 Pax unlocked!</strong> : <>Book <strong>{fmtL(dNxt.min - dubaiBooked)} more</strong> to unlock <strong>{dNxt.reward}</strong></>}
                  </div>
                  <a href="/Dubai_4_Mahine_Creative.jpg" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "8px", fontSize: "11px", fontWeight: 600, color: PURPLE }}>View full contest creative →</a>
                </div>
              )
            }, {
              key: "vli-dec",
              theme: VLI_THEME,
              title: "Health Payout Incentive (VLI)",
              period: "Dec 2026 · Request 1–31 Dec · Upto 15% extra",
              badge: vliPctDec > 0 ? vliPctDisplayDec + " extra" : vliPremDec > 0 ? fmtL(vliPremDec) + " premium" : "No premium yet",
              badgeColor: vliPctDec > 0 ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="VLI Premium" value={fmtL(vliPremDec)} valueColor={C.red} />
                    <StatTile label="VLI %" value={vliPctDisplayDec} valueColor={C.green} />
                    <StatTile label="VLI Amount" value={"Rs." + Math.round(vliAmtDec).toLocaleString("en-IN")} valueColor={C.red} />
                  </div>
                  <MilestoneBar value={vliPremDec} slabs={DEC_VLI_SLABS} label={s => s.pct} />
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: vNxtDec ? C.redLight : C.greenLight, border: `1px solid ${vNxtDec ? "#FECACA" : "#86EFAC"}`, fontSize: "12px", color: vNxtDec ? C.red : C.green }}>
                    {vNxtDec ? <>Book <strong>{fmtL(vNxtDec.min - vliPremDec)} more</strong> to unlock {vNxtDec.pct} extra payout</> : <strong>Top VLI slab — earning 15% extra payout!</strong>}
                  </div>
                  <div style={{ marginTop: "10px", fontSize: "10px", color: C.hint, lineHeight: 1.5 }}>Request date 1–31 Dec 2026. Only New policies; PA, Port and Renewal excluded. Multi-tenure: first-year premium only. Payout released post FLP completion.</div>
                </div>
              )
            }, {
              key: "nov-mahotsav",
              title: "November Mahotsav",
              period: "Nov 2026 · Request 1–30 Nov · Booking till 10 Dec",
              badge: novBooked > 0 ? (nCur ? nCur.reward : fmtL(novBooked) + " booked") : "No bookings yet",
              badgeColor: nCur ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="Net Booked Premium" value={fmtL(novBooked)} valueColor={C.red} />
                    <StatTile label="Net Sourced Premium" value={fmtL(novSourced)} valueColor={C.muted} />
                  </div>
                  <ProgressBar value={novBooked} total={NOV_TOTAL} />
                  <div style={{ position: "relative", height: "18px", marginTop: "4px", marginBottom: "12px" }}>
                    {NOV_SLABS.map((s, i) => {
                      const pct = Math.min(96, (s.min / NOV_TOTAL) * 100);
                      const ach = novBooked >= s.min;
                      return <div key={i} style={{ position: "absolute", left: pct + "%", transform: "translateX(-50%)", fontSize: "9px", fontWeight: 600, color: ach ? C.green : C.hint, whiteSpace: "nowrap" }}>{s.amt}</div>;
                    })}
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: nNxt ? C.redLight : C.greenLight, border: `1px solid ${nNxt ? "#FECACA" : "#86EFAC"}`, fontSize: "12px", color: nNxt ? C.red : C.green }}>
                    {nCur ? nNxt ? <>Unlocked <strong>{nCur.reward}</strong> — Book <strong>{fmtL(nNxt.min - novBooked)} more</strong> for {nNxt.reward}</> : <strong>Top slab — Malaysia 1 Pax unlocked!</strong> : nNxt ? <>Book <strong>{fmtL(nNxt.min - novBooked)} more</strong> to unlock <strong>{nNxt.reward}</strong></> : <strong>Start booking to win!</strong>}
                  </div>
                  <div style={{ marginTop: "10px", fontSize: "10px", color: C.hint, lineHeight: 1.5 }}>Request date 1–30 Nov 2026, booked till 10 Dec. New premium 100% weightage, Port 50%. New SI ≥ Rs.10L, Port ≥ Rs.15L. Policies counted in October Mahotsav are excluded. Renewal, cancelled and 0% payout policies excluded.</div>
                </div>
              )
            }, {
              key: "vli-nov",
              title: "Health Payout Incentive (VLI)",
              period: "Nov 2026 · Request 1–30 Nov · Upto 15% extra",
              badge: vliPremNov > 0 ? (vCurNov ? vCurNov.pct + " extra" : fmtL(vliPremNov) + " premium") : "No premium yet",
              badgeColor: vCurNov ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="VLI Premium" value={fmtL(vliPremNov)} valueColor={C.red} />
                    <StatTile label="VLI %" value={vliPctDisplayNov} valueColor={C.green} />
                    <StatTile label="VLI Amount" value={"Rs." + Math.round(vliAmtNov).toLocaleString("en-IN")} valueColor={C.red} />
                  </div>
                  <ProgressBar value={vliPremNov} total={VLI_TOTAL} />
                  <div style={{ position: "relative", height: "18px", marginTop: "4px", marginBottom: "12px" }}>
                    {NOV_VLI_SLABS.map((s, i) => {
                      const pct = Math.min(96, (s.min / VLI_TOTAL) * 100);
                      const ach = vliPremNov >= s.min;
                      return <div key={i} style={{ position: "absolute", left: pct + "%", transform: "translateX(-50%)", fontSize: "9px", fontWeight: 600, color: ach ? C.green : C.hint, whiteSpace: "nowrap" }}>{s.pct}</div>;
                    })}
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: vNxtNov ? C.redLight : C.greenLight, border: `1px solid ${vNxtNov ? "#FECACA" : "#86EFAC"}`, fontSize: "12px", color: vNxtNov ? C.red : C.green }}>
                    {vNxtNov ? <>Book <strong>{fmtL(vNxtNov.min - vliPremNov)} more</strong> to unlock {vNxtNov.pct} extra payout</> : <strong>Top VLI slab — earning 15% extra payout!</strong>}
                  </div>
                  <div style={{ marginTop: "10px", fontSize: "10px", color: C.hint, lineHeight: 1.5 }}>Request date 1–30 Nov 2026. Only New policies; PA, Port and Renewal excluded. Multi-tenure: first-year premium only. Payout released post FLP completion.</div>
                </div>
              )
            }, {
              key: "online-nov",
              title: "Online Health Booking Contest",
              period: "Nov 2026 · Request 1–30 Nov · PoS/IDEdge only",
              badge: onlineNov >= 1 ? "Rs.500 Earned ✓" : "0 Bookings",
              badgeColor: onlineNov >= 1 ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "14px", marginBottom: "16px" }}>
                    <div>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Eligible Bookings</div>
                      <div style={{ fontSize: "32px", fontWeight: 700, color: onlineNov >= 1 ? C.green : C.red }}>{onlineNov}<span style={{ fontSize: "14px", color: C.muted, fontWeight: 400, marginLeft: "4px" }}>/ 1</span></div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Reward</div>
                      <div style={{ fontSize: "24px", fontWeight: 700, color: onlineNov >= 1 ? C.green : C.muted }}>{onlineNov >= 1 ? "Rs.500" : "Rs.0"}</div>
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: onlineNov >= 1 ? C.greenLight : C.redLight, border: `1px solid ${onlineNov >= 1 ? "#86EFAC" : "#FECACA"}`, fontSize: "12px", color: onlineNov >= 1 ? C.green : C.red }}>
                    {onlineNov >= 1 ? <strong>Reward unlocked — Rs.500 earned!</strong> : <>Book <strong>1 eligible policy</strong> via PoS/IDEdge (min Rs.20,000) to earn <strong>Rs.500</strong></>}
                  </div>
                  <div style={{ marginTop: "10px", fontSize: "10px", color: C.hint, lineHeight: 1.5 }}>Only New + Port via PoS/IDEdge. Request date 1–30 Nov, booked till 10 Dec. Min Rs.20,000 per policy. PA and 0% payout excluded. Max Rs.500.</div>
                </div>
              )
            }, {
              key: "oct-mahotsav",
              title: "October Mahotsav",
              period: "Oct 2026 · Booking till 10 Nov",
              badge: octBooked > 0 ? (oCur ? oCur.reward : fmtL(octBooked) + " booked") : "No bookings yet",
              badgeColor: oCur ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="Net Booked Premium" value={fmtL(octBooked)} valueColor={C.red} />
                    <StatTile label="Net Sourced Premium" value={fmtL(octSourced)} valueColor={C.muted} />
                  </div>
                  <ProgressBar value={octBooked} total={OCT_TOTAL} />
                  <div style={{ position: "relative", height: "18px", marginTop: "4px", marginBottom: "12px" }}>
                    {OCT_SLABS.map((s, i) => {
                      const pct = Math.min(96, (s.min / OCT_TOTAL) * 100);
                      const ach = octBooked >= s.min;
                      return <div key={i} style={{ position: "absolute", left: pct + "%", transform: "translateX(-50%)", fontSize: "9px", fontWeight: 600, color: ach ? C.green : C.hint, whiteSpace: "nowrap" }}>{s.amt}</div>;
                    })}
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: oNxt ? C.redLight : C.greenLight, border: `1px solid ${oNxt ? "#FECACA" : "#86EFAC"}`, fontSize: "12px", color: oNxt ? C.red : C.green }}>
                    {oCur ? oNxt ? <>Unlocked <strong>{oCur.reward}</strong> — Book <strong>{fmtL(oNxt.min - octBooked)} more</strong> for {oNxt.reward}</> : <strong>Top slab — Malaysia 1 Pax unlocked!</strong> : oNxt ? <>Book <strong>{fmtL(oNxt.min - octBooked)} more</strong> to unlock <strong>{oNxt.reward}</strong></> : <strong>Start booking to win!</strong>}
                  </div>
                </div>
              )
            }, {
              key: "vli-oct",
              title: "Health Payout Incentive (VLI)",
              period: "Oct 2026 · Upto 15% extra",
              badge: vliPremOct > 0 ? (vCurOct ? vCurOct.pct + " extra" : fmtL(vliPremOct) + " premium") : "No premium yet",
              badgeColor: vCurOct ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "14px", marginBottom: "16px" }}>
                    <StatTile label="VLI Premium" value={fmtL(vliPremOct)} valueColor={C.red} />
                    <StatTile label="VLI %" value={vliPctDisplayOct} valueColor={C.green} />
                    <StatTile label="VLI Amount" value={"Rs." + Math.round(vliAmtOct).toLocaleString("en-IN")} valueColor={C.red} />
                  </div>
                  <ProgressBar value={vliPremOct} total={VLI_TOTAL} />
                  <div style={{ position: "relative", height: "18px", marginTop: "4px", marginBottom: "12px" }}>
                    {VLI_SLABS.map((s, i) => {
                      const pct = Math.min(96, (s.min / VLI_TOTAL) * 100);
                      const ach = vliPremOct >= s.min;
                      return <div key={i} style={{ position: "absolute", left: pct + "%", transform: "translateX(-50%)", fontSize: "9px", fontWeight: 600, color: ach ? C.green : C.hint, whiteSpace: "nowrap" }}>{s.pct}</div>;
                    })}
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: vNxtOct ? C.redLight : C.greenLight, border: `1px solid ${vNxtOct ? "#FECACA" : "#86EFAC"}`, fontSize: "12px", color: vNxtOct ? C.red : C.green }}>
                    {vNxtOct ? <>Book <strong>{fmtL(vNxtOct.min - vliPremOct)} more</strong> to unlock {vNxtOct.pct} extra payout</> : <strong>Top VLI slab — earning 15% extra payout!</strong>}
                  </div>
                </div>
              )
            }, {
              key: "second-nop-oct",
              title: "Second Policy Contest",
              period: "Oct 2026 · Booking till 10 Nov",
              badge: secondNopOct >= 2 ? "Rs.800 Earned ✓" : secondNopOct === 1 ? "1/2 Policies" : "0 Policies",
              badgeColor: secondNopOct >= 2 ? C.green : secondNopOct === 1 ? "#F59E0B" : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "14px", marginBottom: "16px" }}>
                    <div>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Policies Done</div>
                      <div style={{ fontSize: "32px", fontWeight: 700, color: secondNopOct >= 2 ? C.green : C.red }}>{secondNopOct}<span style={{ fontSize: "14px", color: C.muted, fontWeight: 400, marginLeft: "4px" }}>/ 2</span></div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Reward</div>
                      <div style={{ fontSize: "24px", fontWeight: 700, color: secondNopOct >= 2 ? C.green : C.muted }}>{secondNopOct >= 2 ? "Rs.800" : "Rs.0"}</div>
                    </div>
                  </div>
                  <div style={{ position: "relative", marginBottom: "20px" }}>
                    <div style={{ position: "absolute", top: "16px", left: "16px", right: "16px", height: "4px", background: C.border, borderRadius: "99px", zIndex: 0 }}>
                      <div style={{ height: "100%", borderRadius: "99px", background: C.red, width: secondNopOct >= 2 ? "100%" : secondNopOct === 1 ? "50%" : "0%", transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                      {[{count:0,label:"Start",reward:null},{count:1,label:"1 Policy",reward:null},{count:2,label:"2 Policies",reward:"Rs.800"}].map((m, i) => {
                        const achieved = secondNopOct >= m.count && m.count > 0;
                        const isCurrent = secondNopOct === m.count;
                        return (
                          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                            <div style={{ fontSize: "10px", fontWeight: 700, height: "16px", color: achieved ? C.green : C.hint }}>{m.reward || ""}</div>
                            <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: achieved ? C.green : isCurrent && m.count === 0 ? C.bg : C.border, border: `2.5px solid ${achieved ? C.green : isCurrent ? C.red : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>
                              {achieved ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12L10 17L19 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg> : <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: isCurrent ? C.red : C.border }} />}
                            </div>
                            <div style={{ fontSize: "10px", fontWeight: 600, textAlign: "center", color: achieved ? C.green : isCurrent ? C.red : C.muted }}>{m.label}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: secondNopOct >= 2 ? C.greenLight : C.redLight, border: `1px solid ${secondNopOct >= 2 ? "#86EFAC" : "#FECACA"}`, fontSize: "12px", color: secondNopOct >= 2 ? C.green : C.red }}>
                    {secondNopOct >= 2 ? <strong>Reward unlocked — Rs.800 earned!</strong> : secondNopOct === 1 ? <>1 more New policy needed to unlock <strong>Rs.800</strong></> : <>Book <strong>2 New policies</strong> (min Rs.15,000) to earn Rs.800</>}
                  </div>
                </div>
              )
            }, {
              key: "online-oct",
              title: "Online Health Booking Contest",
              period: "Oct 2026 · PoS/IDEdge only",
              badge: onlineOct >= 1 ? "Rs.500 Earned ✓" : "0 Bookings",
              badgeColor: onlineOct >= 1 ? C.green : C.muted,
              content: (
                <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "14px", marginBottom: "16px" }}>
                    <div>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Eligible Bookings</div>
                      <div style={{ fontSize: "32px", fontWeight: 700, color: onlineOct >= 1 ? C.green : C.red }}>{onlineOct}<span style={{ fontSize: "14px", color: C.muted, fontWeight: 400, marginLeft: "4px" }}>/ 1</span></div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "12px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Reward</div>
                      <div style={{ fontSize: "24px", fontWeight: 700, color: onlineOct >= 1 ? C.green : C.muted }}>{onlineOct >= 1 ? "Rs.500" : "Rs.0"}</div>
                    </div>
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: C.radiusSm, background: onlineOct >= 1 ? C.greenLight : C.redLight, border: `1px solid ${onlineOct >= 1 ? "#86EFAC" : "#FECACA"}`, fontSize: "12px", color: onlineOct >= 1 ? C.green : C.red }}>
                    {onlineOct >= 1 ? <strong>Reward unlocked — Rs.500 earned!</strong> : <>Book <strong>1 eligible policy</strong> via PoS/IDEdge (min Rs.20,000) to earn <strong>Rs.500</strong></>}
                  </div>
                </div>
              )
            }];
            const renderContest = contest => {
              const isExpanded = expandedContest === contest.key;
              const t = contest.theme;
              return (
                <div key={contest.key} style={{ background: C.card, borderRadius: C.radius, boxShadow: t ? "0 2px 10px rgba(0,0,0,0.10)" : C.shadow, marginBottom: "8px", overflow: "hidden", border: t ? `1px solid ${t.border}` : "none" }}>
                  <div onClick={() => setExpandedContest(isExpanded ? null : contest.key)}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", cursor: "pointer", WebkitTapHighlightColor: "transparent", background: t ? t.header : "transparent" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: t ? t.title : C.text }}>{contest.title}</div>
                      <div style={{ fontSize: "11px", color: t ? t.sub : C.muted, marginTop: "2px" }}>{contest.period}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: t ? t.badgeColor : contest.badgeColor,
                        background: t ? t.badgeBg : contest.badgeColor === C.green ? C.greenLight : contest.badgeColor === "#B8860B" ? "#FEF3C7" : "#F3F4F6",
                        padding: "3px 8px", borderRadius: "99px", whiteSpace: "nowrap" }}>
                        {contest.badge}
                      </div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }}>
                        <path d="M6 9L12 15L18 9" stroke={t ? t.chevron : C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  {isExpanded && contest.content}
                </div>
              );
            };
            const pastList = allContests.filter(c => PAST_KEYS.includes(c.key));
            return (<>
              {allContests.filter(c => !PAST_KEYS.includes(c.key)).map(renderContest)}
              <div onClick={() => setShowPast(!showPast)}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
                  marginTop: "16px", marginBottom: "8px", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: C.muted,
                  textTransform: "uppercase", letterSpacing: "0.08em" }}>Past Contests ({pastList.length})</div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  style={{ transform: showPast ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  <path d="M6 9L12 15L18 9" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {showPast && pastList.map(renderContest)}
            </>);
            })()}

            {/* Dates */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "20px" }}>
              {[
                { label: "Dubai Payment Period", value: "1 Dec 2026 – 31 Mar 2027" },
                { label: "Dubai Booking Allowed Till", value: "10 Apr 2027" },
              ].map((d, i) => (
                <div key={i} style={{ background: C.card, borderRadius: C.radiusSm, padding: "10px 12px", boxShadow: C.shadow }}>
                  <div style={{ fontSize: "10px", color: C.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{d.label}</div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: C.text, marginTop: "4px" }}>{d.value}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        input::placeholder { color: ${C.hint} !important; font-weight: 400 !important; }
      `}</style>
    </div>
  );
}
