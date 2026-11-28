import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Award,
  CheckCircle2,
  ChevronRight,
  Coins,
  Crown,
  Flame,
  Gift,
  Heart,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  User,
  Utensils,
} from "lucide-react";
import ProtectedRoute from "../components/ProtectedRoute";
import { useApp } from "../context/AppContext";
import { meals } from "../data/meals";
import { rupees } from "../utils/helpers";

/** Domino's-Style 6-Slice Circular Points Plate Tracker */
function DominosPointsPlate({ currentPoints = 400, targetPoints = 600 }) {
  const totalSlices = 6;
  const pointsPerSlice = targetPoints / totalSlices; // 100 pts per slice
  const filledSlices = Math.min(totalSlices, Math.floor(currentPoints / pointsPerSlice));
  const isComplete = filledSlices === totalSlices;

  // Generates SVG donut arc path between startAngle and endAngle
  const getSlicePath = (index) => {
    const cx = 110;
    const cy = 110;
    const rOuter = 92;
    const rInner = 48;
    const gapDeg = 3.5; // Gap between slices
    const sliceDeg = 360 / totalSlices; // 60 deg

    const startDeg = index * sliceDeg - 90 + gapDeg / 2;
    const endDeg = (index + 1) * sliceDeg - 90 - gapDeg / 2;

    const startRad = (startDeg * Math.PI) / 180;
    const endRad = (endDeg * Math.PI) / 180;

    const x1 = cx + rOuter * Math.cos(startRad);
    const y1 = cy + rOuter * Math.sin(startRad);
    const x2 = cx + rOuter * Math.cos(endRad);
    const y2 = cy + rOuter * Math.sin(endRad);

    const x3 = cx + rInner * Math.cos(endRad);
    const y3 = cy + rInner * Math.sin(endRad);
    const x4 = cx + rInner * Math.cos(startRad);
    const y4 = cy + rInner * Math.sin(startRad);

    return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`;
  };

  return (
    <div
      className="card"
      style={{
        padding: "28px 24px",
        borderRadius: "var(--radius-xl)",
        border: "1.5px solid var(--border)",
        background: "var(--surface)",
        textAlign: "center",
      }}
    >
      <div className="row between" style={{ marginBottom: 14 }}>
        <p className="eyebrow" style={{ color: "var(--lime-accent)" }}>
          DOMINO'S-STYLE REWARDS PLATE
        </p>
        <span
          className="badge"
          style={{ background: "var(--sun-soft)", color: "#92400e", fontWeight: 800 }}
        >
          {filledSlices} / {totalSlices} QUARTERS
        </span>
      </div>

      <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>Free Chef Meal Tracker</h3>
      <p className="small muted" style={{ marginTop: 2, marginBottom: 16 }}>
        Each quarter slice represents 100 MealPoints earned.
      </p>

      {/* SVG 6-Slice Plate Wheel */}
      <div style={{ position: "relative", width: 220, height: 220, margin: "0 auto" }}>
        <svg viewBox="0 0 220 220" width="220" height="220">
          <defs>
            <linearGradient id="slice_gold_grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#70ad27" />
              <stop offset="100%" stopColor="#84cc16" />
            </linearGradient>
            <linearGradient id="slice_glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>

          {/* Outer Ring Border */}
          <circle cx="110" cy="110" r="98" fill="none" stroke="var(--border)" strokeWidth="2" />

          {/* Render 6 Slices */}
          {Array.from({ length: totalSlices }).map((_, i) => {
            const isFilled = i < filledSlices;
            return (
              <path
                key={i}
                d={getSlicePath(i)}
                fill={isFilled ? "url(#slice_gold_grad)" : "var(--surface-2)"}
                stroke={isFilled ? "#568f1c" : "var(--border)"}
                strokeWidth={isFilled ? "2" : "1.5"}
                strokeDasharray={isFilled ? "none" : "3,3"}
                style={{
                  transition: "all 400ms ease",
                  filter: isFilled ? "drop-shadow(0 2px 4px rgba(112, 173, 39, 0.3))" : "none",
                }}
              />
            );
          })}

          {/* Inner Plate Hub */}
          <circle
            cx="110"
            cy="110"
            r="44"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="2"
          />
        </svg>

        {/* Center Text inside Donut Hole */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: "1.4rem" }}>🥗</span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem",
              fontWeight: 900,
              color: "var(--lime-accent)",
              lineHeight: 1,
            }}
          >
            {currentPoints}
          </span>
          <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontWeight: 700 }}>
            / 600 PTS
          </span>
        </div>
      </div>

      {/* Plate Status & Milestone */}
      {isComplete ? (
        <div
          style={{
            marginTop: 18,
            background: "linear-gradient(135deg, #fef3c7, #fde68a)",
            borderRadius: "var(--radius-m)",
            padding: "14px 16px",
            color: "#92400e",
            border: "1.5px solid #fcd34d",
          }}
        >
          <p style={{ fontWeight: 900, fontSize: "1rem" }}>🎉 Plate Complete! Ready to Redeem!</p>
          <p style={{ fontSize: "0.82rem", marginTop: 4 }}>
            Your plate is full! Redeem all <strong>600 MealPoints</strong> for{" "}
            <strong>1 FREE meal of your choice</strong> from your Favourites list.
          </p>
        </div>
      ) : (
        <div
          style={{
            marginTop: 18,
            background: "var(--lime-light)",
            borderRadius: "var(--radius-m)",
            padding: "12px 14px",
            color: "var(--accent-text)",
          }}
        >
          <p style={{ fontWeight: 800, fontSize: "0.92rem" }}>
            🍽️ {filledSlices} / 6 Quarters Filled ({currentPoints} pts)
          </p>
          <p style={{ fontSize: "0.8rem", marginTop: 4 }}>
            Earn <strong>{targetPoints - currentPoints} more points</strong> ({totalSlices - filledSlices} more quarters) to unlock a{" "}
            <strong>FREE meal</strong> of your choice from your Favourites!
          </p>
        </div>
      )}

      {isComplete ? (
        <Link
          to="/saved"
          className="btn btn-primary btn-sm"
          style={{ marginTop: 16, width: "100%" }}
        >
          <ShoppingBag size={14} /> Redeem FREE Meal from Favourites 🎉
        </Link>
      ) : (
        <Link
          to="/explore"
          className="btn btn-ghost btn-sm"
          style={{ marginTop: 16, width: "100%" }}
        >
          Order & Earn More Points →
        </Link>
      )}
    </div>
  );
}

export default function Profile() {
  const { user, updateUser, saved, orders } = useApp();
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [weight, setWeight] = useState(user?.weight || 68);
  const [goal, setGoal] = useState(user?.goal || "Maintain Weight");
  const [address, setAddress] = useState(
    user?.address || "Flat 402, Green Valley Apts, Indiranagar, Bengaluru"
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({ name, phone, weight: Number(weight), goal, address });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const initialLetter = (name || user?.name || "U").charAt(0).toUpperCase();

  return (
    <ProtectedRoute>
      <main className="container page">
        {/* Profile Hero Header Banner with Avatar & Badges */}
        <section className="profile-hero">
          <div className="profile-avatar-wrap">{initialLetter}</div>

          <div className="profile-hero-info">
            <h1 style={{ color: "#ffffff", fontSize: "2.3rem", fontWeight: 800 }}>
              {name || user?.name || "My Account"}
            </h1>
            <p style={{ color: "#a7f3d0", marginTop: 4, fontSize: "0.95rem" }}>
              {user?.email} · {phone || "Phone not provided"}
            </p>

            <div className="profile-badges">
              <span
                className="badge"
                style={{
                  background: "rgba(255, 255, 255, 0.18)",
                  color: "#fef08a",
                  borderColor: "rgba(255, 255, 255, 0.3)",
                }}
              >
                <Crown size={14} color="var(--sun-gold)" /> Gold Tier Member
              </span>
              <Link
                to="/streak"
                className="streak-pill"
                style={{
                  background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                  color: "#92400e",
                  textDecoration: "none",
                }}
                title="View Streak Membership Challenge — Gold Plan at Day 15!"
              >
                <Flame size={15} fill="#f59e0b" color="#f59e0b" /> 🔥 5-Day Streak (Gold Plan at Day 15 👑)
              </Link>
              <span
                className="badge"
                style={{
                  background: "rgba(255, 255, 255, 0.18)",
                  color: "#86efac",
                  borderColor: "rgba(255, 255, 255, 0.3)",
                }}
              >
                <Coins size={14} /> 400 MealPoints
              </span>
            </div>
          </div>

          <Link to="/premium" className="btn btn-accent btn-sm">
            <Crown size={14} /> Manage Membership
          </Link>
        </section>

        {/* 2-Column Responsive Layout: Left = Account Form, Right = Domino's 6-Quarter Plate & Quick Links */}
        <div className="grid grid-2" style={{ alignItems: "start", gap: 32 }}>
          {/* Left Column: Account Details Form */}
          <form className="card" onSubmit={handleSubmit} style={{ padding: 32 }}>
            <div className="row between" style={{ marginBottom: 20 }}>
              <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <User size={18} color="var(--lime-accent)" />
                Personal Account Details
              </h3>
              <span className="small muted">Updated for delivery & meal plans</span>
            </div>

            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <div style={{ position: "relative" }}>
                <input
                  id="email"
                  className="input"
                  value={user?.email || ""}
                  disabled
                  style={{ paddingRight: 90 }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "0.74rem",
                    color: "var(--lime-accent)",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  <CheckCircle2 size={13} /> Verified
                </span>
              </div>
            </div>

            <div className="grid grid-2" style={{ gap: 14 }}>
              <div className="field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  className="input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit number"
                />
              </div>

              <div className="field">
                <label htmlFor="weight">Body Weight (kg)</label>
                <input
                  id="weight"
                  type="number"
                  className="input"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label>Fitness & Health Goal</label>
              <select
                className="select"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="Weight Loss">Weight Loss (Caloric Deficit & High Protein)</option>
                <option value="Maintain Weight">Maintain Weight (Balanced Macros)</option>
                <option value="Weight Gain">Muscle & Weight Gain (Caloric Surplus)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="address">Default Delivery Address</label>
              <textarea
                id="address"
                className="textarea"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House no, building name, street, city, pin code"
              />
            </div>

            {savedSuccess && (
              <div className="form-alert success" style={{ marginTop: 12 }}>
                <CheckCircle2 size={16} />
                Profile details successfully saved and updated!
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ marginTop: 16, width: "100%" }}
            >
              <Save size={16} /> Save Profile Changes
            </button>
          </form>

          {/* Right Column: Domino's 6-Quarter Points Wheel & Shortcuts */}
          <div className="stack" style={{ gap: 24 }}>
            {/* DOMINO'S STYLE 6-QUARTERS POINTS PLATE */}
            <DominosPointsPlate currentPoints={400} targetPoints={600} />

            {/* Streak Challenge Shortcut Card */}
            <div
              className="card"
              style={{
                background: "linear-gradient(135deg, var(--forest-dark), #17422c)",
                color: "#ffffff",
                padding: 26,
                border: "1.5px solid rgba(245, 158, 11, 0.4)",
              }}
            >
              <div className="row between" style={{ marginBottom: 10 }}>
                <span className="badge" style={{ background: "var(--sun-soft)", color: "#92400e", fontWeight: 800 }}>
                  STREAK CHALLENGE
                </span>
                <span style={{ color: "#fef08a", fontSize: "0.85rem", fontWeight: 700 }}>Day 5 of 15</span>
              </div>
              <h3 style={{ color: "#ffffff", fontSize: "1.3rem", fontWeight: 800 }}>
                Earn FREE Memberships! 👑
              </h3>
              <p style={{ color: "#a7f3d0", fontSize: "0.88rem", marginTop: 8 }}>
                Hit <strong style={{ color: "#d1fae5" }}>10-day streak</strong> → Silver Plan FREE 20 days<br />
                Hit <strong style={{ color: "#fef08a" }}>15-day streak</strong> → Gold Plan FREE 20 days!
              </p>

              {/* Silver / Gold visual strip */}
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "8px 10px",
                    borderRadius: "var(--radius-s)",
                    background: "rgba(156,163,175,0.2)",
                    border: "1px solid #9ca3af",
                    textAlign: "center",
                  }}
                >
                  <span style={{ fontSize: "1.2rem" }}>🥈</span>
                  <p style={{ color: "#d1fae5", fontSize: "0.72rem", fontWeight: 800, marginTop: 2 }}>Day 10</p>
                  <p style={{ color: "#a4bea9", fontSize: "0.65rem" }}>Silver · 20 Days</p>
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: "8px 10px",
                    borderRadius: "var(--radius-s)",
                    background: "rgba(245,158,11,0.2)",
                    border: "1px solid #f59e0b",
                    textAlign: "center",
                  }}
                >
                  <span style={{ fontSize: "1.2rem" }}>👑</span>
                  <p style={{ color: "#fef08a", fontSize: "0.72rem", fontWeight: 800, marginTop: 2 }}>Day 15</p>
                  <p style={{ color: "#fde68a", fontSize: "0.65rem" }}>Gold · 20 Days</p>
                </div>
              </div>

              <Link to="/streak" className="btn btn-accent btn-sm" style={{ marginTop: 16, width: "100%" }}>
                <Flame size={15} /> View Streak Journey →
              </Link>
            </div>

            {/* Quick Activity Shortcuts */}
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 14 }}>Quick Shortcuts</h3>
              <div className="stack" style={{ gap: 10 }}>
                <Link to="/orders" className="ingredient-row between">
                  <div className="row" style={{ gap: 12 }}>
                    <ShoppingBag size={18} color="var(--lime-accent)" />
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>Track Orders</p>
                      <p className="small muted">{orders?.length || 0} orders placed</p>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </Link>

                <Link to="/saved" className="ingredient-row between">
                  <div className="row" style={{ gap: 12 }}>
                    <Heart size={18} color="#ef4444" />
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>Wishlist & Favourites</p>
                      <p className="small muted">{saved?.length || 0} meals saved</p>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </Link>

                <Link to="/nutrition" className="ingredient-row between">
                  <div className="row" style={{ gap: 12 }}>
                    <Activity size={18} color="var(--sun-gold)" />
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>BMI & Calorie Tracker</p>
                      <p className="small muted">Live metrics & target adjustment</p>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
