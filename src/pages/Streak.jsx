import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  ShoppingBag,
  Sparkles,
  Star,
  Trophy,
  Utensils,
  Zap,
} from "lucide-react";

export default function Streak() {
  const currentStreak = 5;
  const targetStreak = 15;
  const progressPct = Math.round((currentStreak / targetStreak) * 100);

  const milestones = [
    {
      day: 5,
      title: "Kickstart Achiever",
      reward: "+50 Bonus MealPoints",
      icon: "🔥",
      color: "#70ad27",
      borderColor: "var(--lime-accent)",
      badgeBg: "#dcfce7",
      badgeColor: "#16a34a",
      badgeBorder: "#86efac",
      desc: "Earn 50 bonus MealPoints credited to your account for staying consistent for 5 days.",
    },
    {
      day: 10,
      title: "Silver Membership — FREE 20 Days!",
      reward: "🥈 Silver Plan FREE for 20 Days",
      icon: "🥈",
      color: "#6b7280",
      borderColor: "#9ca3af",
      badgeBg: "#f3f4f6",
      badgeColor: "#374151",
      badgeBorder: "#9ca3af",
      desc: "Hit your 10-day streak and unlock our Silver Membership Plan absolutely FREE for 20 days — enjoy priority support, meal scheduling and more!",
    },
    {
      day: 15,
      title: "Gold Membership — FREE 20 Days! 🏆",
      reward: "👑 Gold Plan FREE for 20 Days",
      icon: "👑",
      color: "#f59e0b",
      borderColor: "#f59e0b",
      badgeBg: "#fef3c7",
      badgeColor: "#92400e",
      badgeBorder: "#fcd34d",
      desc: "The ultimate reward! Complete a 15-day streak and get our premium Gold Membership FREE for 20 days — includes personal trainer chatbot, exclusive menus & VIP offers!",
    },
  ];

  return (
    <main className="container page">
      {/* ── Hero Banner ── */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, #1b3826 0%, #0d281a 100%)",
          borderRadius: "var(--radius-xl)",
          padding: "44px 40px",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          boxShadow: "0 14px 40px rgba(13, 40, 26, 0.4)",
          border: "1.5px solid rgba(245, 158, 11, 0.35)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: 660 }}>
          <div className="row" style={{ gap: 10, marginBottom: 14 }}>
            <span
              className="streak-pill"
              style={{
                background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                color: "#92400e",
                fontSize: "0.9rem",
                padding: "8px 16px",
              }}
            >
              <Flame size={18} fill="#f59e0b" color="#f59e0b" />
              🔥 {currentStreak}-DAY ACTIVE STREAK
            </span>

            <span
              className="badge"
              style={{
                background: "rgba(245, 158, 11, 0.2)",
                color: "#fef08a",
                borderColor: "#f59e0b",
              }}
            >
              <Trophy size={14} color="#f59e0b" /> 15-Day Membership Challenge
            </span>
          </div>

          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900 }}>
            Keep Your Streak Burning! <br />
            <span style={{ color: "#fef08a" }}>Unlock FREE Memberships 👑</span>
          </h1>

          <p style={{ color: "#a7f3d0", marginTop: 14, fontSize: "1.05rem", lineHeight: 1.65 }}>
            Eat healthy every day and maintain your streak. Hit <strong style={{ color: "#d1fae5" }}>10 days</strong> for
            a FREE Silver Membership, and <strong style={{ color: "#fef08a" }}>15 days</strong> for a FREE Gold
            Membership — both valid for 20 days!
          </p>

          <div className="row" style={{ gap: 14, marginTop: 24 }}>
            <Link to="/explore" className="btn btn-primary btn-lg">
              <ShoppingBag size={18} /> Order Today's Meal
            </Link>
            <Link to="/meal-planner" className="btn btn-accent btn-lg">
              <Utensils size={18} /> Log in Planner
            </Link>
          </div>
        </div>

        {/* Streak Counter Box */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(245, 158, 11, 0.4)",
            backdropFilter: "blur(14px)",
            borderRadius: "var(--radius-xl)",
            padding: "32px 36px",
            textAlign: "center",
            minWidth: 260,
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #fef3c7, #fde68a)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 14px",
              boxShadow: "0 0 25px rgba(245, 158, 11, 0.4)",
            }}
          >
            <Flame size={44} fill="#ea580c" color="#ea580c" />
          </div>

          <h3
            style={{
              fontSize: "2.6rem",
              fontWeight: 900,
              color: "#ffffff",
              fontFamily: "var(--font-display)",
            }}
          >
            {currentStreak}{" "}
            <span style={{ fontSize: "1.1rem", color: "#a7f3d0" }}>/ 15 Days</span>
          </h3>

          <p style={{ color: "#fef08a", fontSize: "0.9rem", fontWeight: 700, marginTop: 4 }}>
            {15 - currentStreak} days to Gold Membership!
          </p>

          <div className="progress accent" style={{ height: 10, margin: "16px 0 8px" }}>
            <span style={{ width: `${progressPct}%` }} />
          </div>
          <span className="small" style={{ color: "#a7f3d0", fontSize: "0.78rem" }}>
            {progressPct}% to Gold Plan unlock
          </span>
        </div>
      </section>

      {/* ── Membership Reward Cards ── */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">STREAK REWARD MILESTONES</p>
            <h2>Unlock Free Memberships Along the Way</h2>
          </div>
          <span className="small muted">Current streak: {currentStreak} days 🔥</span>
        </div>

        <div className="grid grid-3">
          {milestones.map((m) => {
            const isUnlocked = currentStreak >= m.day;
            return (
              <div
                key={m.day}
                className="card"
                style={{
                  borderTop: `4px solid ${m.borderColor}`,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  background: isUnlocked ? (m.day === 15 ? "#fffbeb" : "#f0fdf4") : "var(--surface)",
                  transition: "all var(--transition)",
                  boxShadow: isUnlocked ? "var(--shadow-md)" : "var(--shadow-sm)",
                }}
              >
                <div style={{ fontSize: "2.4rem", lineHeight: 1 }}>{m.icon}</div>

                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    color: m.color,
                    letterSpacing: "0.08em",
                  }}
                >
                  DAY {m.day} MILESTONE
                </span>

                <h3 style={{ fontSize: "1.1rem", fontWeight: 800, lineHeight: 1.3 }}>{m.title}</h3>

                <p
                  style={{
                    fontWeight: 800,
                    fontSize: "1rem",
                    color: m.color,
                    padding: "8px 14px",
                    background: m.badgeBg,
                    borderRadius: "var(--radius-s)",
                    border: `1px solid ${m.badgeBorder}`,
                  }}
                >
                  {m.reward}
                </p>

                <p className="muted small" style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {m.desc}
                </p>

                <div style={{ marginTop: "auto", paddingTop: 14 }}>
                  {isUnlocked ? (
                    <span
                      className="badge"
                      style={{
                        background: m.badgeBg,
                        color: m.badgeColor,
                        borderColor: m.badgeBorder,
                        fontSize: "0.8rem",
                        padding: "6px 12px",
                      }}
                    >
                      <CheckCircle2 size={14} /> Unlocked! 🎉
                    </span>
                  ) : (
                    <span
                      className="badge"
                      style={{ background: "var(--surface-2)", fontSize: "0.8rem", padding: "6px 12px" }}
                    >
                      <Lock size={13} /> {m.day - currentStreak} more days needed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Gold Plan Preview Banner ── */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #d97706 100%)",
          borderRadius: "var(--radius-xl)",
          padding: "36px 44px",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          boxShadow: "0 10px 30px rgba(180, 83, 9, 0.3)",
          border: "2px solid #fef08a",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: 660 }}>
          <span
            className="badge"
            style={{
              background: "rgba(0,0,0,0.3)",
              color: "#fef08a",
              borderColor: "#fef08a",
              fontWeight: 800,
              marginBottom: 10,
            }}
          >
            <Crown size={14} /> 15-DAY STREAK — GOLD MEMBERSHIP REWARD
          </span>
          <h2 style={{ color: "#ffffff", fontSize: "2.1rem", fontWeight: 900 }}>
            What's Included in the FREE Gold Plan?
          </h2>
          <p style={{ color: "#fef3c7", fontSize: "1rem", marginTop: 8, lineHeight: 1.65 }}>
            Complete your 15-day streak and unlock our most premium plan — absolutely free for 20 days:
          </p>

          <div className="grid grid-2" style={{ gap: 10, marginTop: 18 }}>
            {[
              "Gold Personal Trainer AI Chatbot",
              "Exclusive Chef's Secret Menu (30+ dishes)",
              "Priority Order Queue & Express Delivery",
              "Flat 20% Off on All Orders for 20 Days",
              "VIP Meal Planner with Calorie Auto-Sync",
              "Dedicated Nutrition Coach Support",
            ].map((item) => (
              <div key={item} className="row" style={{ gap: 10, color: "#ffffff", fontSize: "0.92rem" }}>
                <CheckCircle2 size={17} color="#fef08a" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "var(--radius-l)",
              background: "rgba(0,0,0,0.25)",
              border: "2px dashed #fef08a",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 14px",
            }}
          >
            <Crown size={60} color="#fef08a" />
          </div>
          <p style={{ fontWeight: 800, color: "#fef08a", fontSize: "1.1rem" }}>Gold Plan</p>
          <p style={{ color: "#fef3c7", fontSize: "0.82rem" }}>FREE for 20 Days</p>
        </div>
      </section>

      {/* ── 15-Day Calendar Grid ── */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">DAILY PROGRESSION</p>
            <h2>15-Day Streak Calendar</h2>
          </div>
          <span className="small muted">🔥 Flame = day completed · 👑 = Gold unlocks · 🥈 = Silver unlocks</span>
        </div>

        <div
          className="card"
          style={{
            padding: 30,
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 14,
          }}
        >
          {Array.from({ length: 15 }, (_, i) => {
            const dayNum = i + 1;
            const isCompleted = dayNum <= currentStreak;
            const isGold = dayNum === 15;
            const isSilver = dayNum === 10;

            return (
              <div
                key={dayNum}
                style={{
                  padding: "18px 8px",
                  borderRadius: "var(--radius-m)",
                  border: isCompleted
                    ? "2px solid #84cc16"
                    : isGold
                    ? "2px dashed #f59e0b"
                    : isSilver
                    ? "2px dashed #9ca3af"
                    : "1px solid var(--border)",
                  background: isCompleted
                    ? "var(--lime-light)"
                    : isGold
                    ? "#fef3c7"
                    : isSilver
                    ? "#f9fafb"
                    : "var(--surface-2)",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  transition: "all var(--transition-fast)",
                }}
              >
                <span
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    color: isCompleted
                      ? "var(--lime-accent)"
                      : isGold
                      ? "#b45309"
                      : isSilver
                      ? "#6b7280"
                      : "var(--text-muted)",
                  }}
                >
                  Day {dayNum}
                </span>

                <span style={{ fontSize: "1.3rem" }}>
                  {isCompleted ? "🔥" : isGold ? "👑" : isSilver ? "🥈" : "🔒"}
                </span>

                {(isGold || isSilver) && (
                  <span
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 800,
                      color: isGold ? "#b45309" : "#6b7280",
                      textTransform: "uppercase",
                    }}
                  >
                    {isGold ? "Gold" : "Silver"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
