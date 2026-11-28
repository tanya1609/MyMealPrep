import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Gift,
  Info,
  Percent,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { cartTotals, coupons, rupees } from "../utils/helpers";

/** 6-quarter circular progress plate (mirrors Profile page wheel) */
function MiniPlate({ filled = 4, total = 6 }) {
  const getSlicePath = (index) => {
    const cx = 60, cy = 60, rOuter = 50, rInner = 26, gapDeg = 4;
    const sliceDeg = 360 / total;
    const startDeg = index * sliceDeg - 90 + gapDeg / 2;
    const endDeg = (index + 1) * sliceDeg - 90 - gapDeg / 2;
    const toRad = (d) => (d * Math.PI) / 180;
    const x1 = cx + rOuter * Math.cos(toRad(startDeg));
    const y1 = cy + rOuter * Math.sin(toRad(startDeg));
    const x2 = cx + rOuter * Math.cos(toRad(endDeg));
    const y2 = cy + rOuter * Math.sin(toRad(endDeg));
    const x3 = cx + rInner * Math.cos(toRad(endDeg));
    const y3 = cy + rInner * Math.sin(toRad(endDeg));
    const x4 = cx + rInner * Math.cos(toRad(startDeg));
    const y4 = cy + rInner * Math.sin(toRad(startDeg));
    return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`;
  };

  return (
    <svg viewBox="0 0 120 120" width={90} height={90}>
      <circle cx="60" cy="60" r="55" fill="none" stroke="var(--border)" strokeWidth="1.5" />
      {Array.from({ length: total }).map((_, i) => (
        <path
          key={i}
          d={getSlicePath(i)}
          fill={i < filled ? "url(#mini_lime)" : "var(--surface-2)"}
          stroke={i < filled ? "#568f1c" : "var(--border)"}
          strokeWidth={i < filled ? 1.5 : 1}
          style={{ transition: "all 400ms ease" }}
        />
      ))}
      <defs>
        <linearGradient id="mini_lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#70ad27" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="22" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="60" y="65" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--lime-accent)">
        {filled * 100}
      </text>
    </svg>
  );
}

export default function Cart() {
  const { cartLines, setQty, removeFromCart } = useApp();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState("");

  const discountPercent = applied ? coupons[applied] ?? 0 : 0;
  const baseTotals = cartTotals(cartLines, discountPercent);
  const subtotal = baseTotals.subtotal;
  const finalTotal = baseTotals.total;

  // Points logic: 500+ order always earns 100 pts (no early redemption)
  const is500Unlocked = subtotal >= 500;
  const is1000Unlocked = subtotal >= 1000;
  const pointsEarned = is500Unlocked ? 100 : 0;
  const neededFor500 = Math.max(0, 500 - subtotal);

  // Existing user points (mock: 400)
  const existingPoints = 400;
  const projectedTotal = existingPoints + pointsEarned;
  const filledSlices = Math.min(6, Math.floor(existingPoints / 100)); // current slices filled

  const applyCoupon = (couponCode) => {
    const key = (couponCode || code).trim().toUpperCase();
    if (!key) return setError("Enter a coupon code.");
    if (!(key in coupons)) return setError("That coupon code isn't valid.");
    setApplied(key);
    setError("");
    setCode("");
  };

  if (cartLines.length === 0) {
    return (
      <main className="container page">
        <div
          className="empty-state"
          style={{
            maxWidth: 600,
            margin: "40px auto",
            padding: "56px 24px",
            background: "var(--surface)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "var(--lime-light)",
              color: "var(--lime-accent)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 20px",
            }}
          >
            <ShoppingBag size={34} />
          </div>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 800 }}>Your cart is empty</h2>
          <p className="muted small" style={{ marginTop: 8, maxWidth: 360, marginInline: "auto" }}>
            Add chef-prepared healthy meals, power bowls, or guilt-free cravings to your bag!
          </p>
          <Link to="/explore" className="btn btn-primary btn-lg" style={{ marginTop: 24 }}>
            Explore Menu Now <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container page">
      {/* Header */}
      <section className="section">
        <p className="eyebrow">SHOPPING BAG</p>
        <h1 style={{ marginTop: 6, fontSize: "2.3rem", fontWeight: 800 }}>Review Your Meals</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          {cartLines.length} item(s) in your cart ready for fresh delivery.
        </p>
      </section>

      {/* ── MealPoints Progress Banner ── */}
      <div
        style={{
          background: is500Unlocked
            ? "linear-gradient(135deg, #f0fdf4, #dcfce7)"
            : "var(--surface)",
          border: `1.5px solid ${is500Unlocked ? "var(--lime-accent)" : "var(--border)"}`,
          borderRadius: "var(--radius-l)",
          padding: "18px 24px",
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <MiniPlate filled={filledSlices} total={6} />

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <Coins size={18} color={is500Unlocked ? "var(--lime-accent)" : "var(--sun-gold)"} />
            <span style={{ fontWeight: 800, fontSize: "0.95rem" }}>
              {is500Unlocked ? (
                <span style={{ color: "var(--accent-text)" }}>
                  🎉 +100 MealPoints will be added to your plate after delivery!
                </span>
              ) : (
                <span>
                  Add <strong style={{ color: "var(--lime-accent)" }}>₹{neededFor500} more</strong> to earn{" "}
                  <strong>+100 MealPoints</strong> 🪙
                </span>
              )}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <div style={{ flex: 1, height: 8, borderRadius: 99, background: "var(--surface-2)", border: "1px solid var(--border)", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${Math.min(100, Math.round((subtotal / 500) * 100))}%`,
                  background: "var(--lime-accent)",
                  borderRadius: 99,
                  transition: "width 500ms ease",
                }}
              />
            </div>
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--text-muted)", whiteSpace: "nowrap" }}>
              ₹{subtotal} / ₹500
            </span>
          </div>

          <p
            style={{
              fontSize: "0.78rem",
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Info size={12} />
            Points accumulate on your plate — fill all 6 quarters (600 pts) to redeem 1 FREE meal from your favourites.
          </p>
        </div>

        {/* Current plate status */}
        <div
          style={{
            textAlign: "center",
            padding: "10px 16px",
            background: "var(--surface)",
            borderRadius: "var(--radius-m)",
            border: "1px solid var(--border)",
            minWidth: 110,
          }}
        >
          <p style={{ fontWeight: 900, fontSize: "1.3rem", color: "var(--lime-accent)", lineHeight: 1 }}>
            {filledSlices}<span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)" }}>/6</span>
          </p>
          <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 700, marginTop: 2 }}>
            Quarters Filled
          </p>
          <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 2 }}>
            {existingPoints} pts
          </p>
        </div>
      </div>

      {/* ── Scratch Card for ₹1000+ ── */}
      {is1000Unlocked && (
        <ScratchCard />
      )}

      {/* Grid: Cart Items + Summary */}
      <div className="grid" style={{ gridTemplateColumns: "1.6fr 1fr", alignItems: "start", gap: 28 }}>
        {/* Cart Line Items */}
        <div className="card" style={{ padding: 24 }}>
          {cartLines.map(({ meal, qty }) => (
            <div key={meal.id} className="table-row">
              <img
                className="thumb-sm"
                src={meal.image}
                alt={meal.name}
                loading="lazy"
                style={{ width: 84, height: 84, borderRadius: "var(--radius-m)" }}
              />

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontWeight: 700, fontSize: "1.05rem" }}>{meal.name}</p>
                <p className="muted small" style={{ fontSize: "0.82rem", marginTop: 2 }}>
                  {meal.category} · {meal.calories} kcal · {rupees(meal.price)} each
                </p>
                <span
                  className={`badge ${meal.dietaryType === "Veg" ? "badge-veg" : "badge-nonveg"}`}
                  style={{ marginTop: 6, fontSize: "0.68rem" }}
                >
                  {meal.dietaryType}
                </span>
              </div>

              <div className="qty">
                <button onClick={() => setQty(meal.id, qty - 1)} aria-label="Decrease">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(meal.id, qty + 1)} aria-label="Increase">+</button>
              </div>

              <span className="price" style={{ minWidth: 80, textAlign: "right", fontSize: "1.2rem" }}>
                {rupees(meal.price * qty)}
              </span>

              <button
                className="btn btn-link"
                style={{ color: "#ef4444", padding: 6 }}
                onClick={() => removeFromCart(meal.id)}
                title="Remove item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <aside className="card stack" style={{ gap: 16, padding: 28 }}>
          <h3 style={{ fontSize: "1.3rem" }}>Order Summary</h3>

          {/* Coupon Input */}
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="coupon">Have a coupon code?</label>
            <div className="row-nowrap" style={{ gap: 8 }}>
              <input
                id="coupon"
                className="input"
                value={code}
                placeholder="WELCOME10"
                onChange={(e) => setCode(e.target.value)}
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={() => applyCoupon()}>
                Apply
              </button>
            </div>
            {error && <span className="error-text">{error}</span>}
            {applied && (
              <span className="small" style={{ color: "var(--lime-accent)", fontWeight: 700, marginTop: 4 }}>
                ✓ {applied} applied — {coupons[applied]}% Discount!{" "}
                <button className="btn btn-link small" onClick={() => setApplied(null)}>
                  Remove
                </button>
              </span>
            )}
          </div>

          <div className="divider" />

          {/* Price breakdown */}
          <div className="row between small">
            <span>Subtotal</span>
            <span>{rupees(subtotal)}</span>
          </div>

          <div className="row between small">
            <span>Coupon Discount</span>
            <span style={{ color: "var(--lime-accent)", fontWeight: 700 }}>
              −{rupees(baseTotals.discount)}
            </span>
          </div>

          <div className="row between small">
            <span>Delivery Charges</span>
            <span>
              {baseTotals.delivery === 0 ? (
                <strong style={{ color: "var(--lime-accent)" }}>FREE</strong>
              ) : (
                rupees(baseTotals.delivery)
              )}
            </span>
          </div>

          <div className="divider" />

          <div className="row between">
            <strong style={{ fontSize: "1.1rem" }}>Final Total</strong>
            <span className="price" style={{ fontSize: "1.6rem", color: "var(--lime-accent)" }}>
              {rupees(finalTotal)}
            </span>
          </div>

          {/* Points earned note */}
          {is500Unlocked && (
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "var(--radius-s)",
                background: "var(--lime-light)",
                color: "var(--accent-text)",
                fontSize: "0.82rem",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Coins size={15} />
              +100 MealPoints will be credited after delivery! 🪙
            </div>
          )}

          <button
            className="btn btn-primary btn-block btn-lg"
            onClick={() =>
              navigate(
                `/checkout?coupon=${encodeURIComponent(applied ?? "")}&points=0`
              )
            }
          >
            Proceed to Checkout <ArrowRight size={18} />
          </button>

          <p className="small muted" style={{ textAlign: "center", fontSize: "0.78rem" }}>
            <ShieldCheck size={14} style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} />
            Safe & 256-bit encrypted checkout
          </p>
        </aside>
      </div>
    </main>
  );
}

/** Scratch card component for ₹1000+ orders */
function ScratchCard() {
  const [scratched, setScratched] = useState(false);

  return (
    <section
      className="section"
      style={{
        background: "linear-gradient(135deg, #78350f 0%, #b45309 60%, #d97706 100%)",
        borderRadius: "var(--radius-xl)",
        padding: "28px 36px",
        color: "#ffffff",
        boxShadow: "0 10px 30px rgba(180, 83, 9, 0.35)",
        border: "2px solid #fef08a",
        marginBottom: 32,
      }}
    >
      <div className="row between" style={{ alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div style={{ maxWidth: 520 }}>
          <span
            className="badge"
            style={{ background: "rgba(0,0,0,0.3)", color: "#fef08a", borderColor: "#fef08a", marginBottom: 8 }}
          >
            <Sparkles size={13} /> ₹1000+ ORDER BONUS REWARD
          </span>
          <h3 style={{ color: "#ffffff", fontSize: "1.6rem", fontWeight: 800 }}>
            Your VIP Mystery Scratch Card
          </h3>
          <p style={{ color: "#fef3c7", fontSize: "0.92rem", marginTop: 4 }}>
            {scratched
              ? "Congratulations! Your free reward voucher is ready to claim."
              : "Tap or click the golden foil card on the right to scratch and reveal your reward!"}
          </p>
        </div>

        <div
          onClick={() => setScratched(true)}
          style={{
            width: 280,
            minHeight: 110,
            borderRadius: "var(--radius-l)",
            cursor: scratched ? "default" : "pointer",
            padding: "16px 20px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: scratched
              ? "#ffffff"
              : "linear-gradient(135deg, #fcd34d, #f59e0b, #d97706)",
            color: scratched ? "#141a16" : "#ffffff",
            boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
            border: "2px dashed #fef08a",
            transition: "all var(--transition)",
          }}
        >
          {!scratched ? (
            <>
              <Sparkles size={28} color="#ffffff" />
              <p style={{ fontWeight: 800, fontSize: "1.05rem", marginTop: 6 }}>✨ CLICK TO SCRATCH ✨</p>
              <span style={{ fontSize: "0.75rem", color: "#fef3c7" }}>Tap to reveal your free gift</span>
            </>
          ) : (
            <div style={{ animation: "fade-up 300ms ease" }}>
              <span style={{ fontSize: "1.5rem" }}>🍨</span>
              <p style={{ fontWeight: 900, color: "#92400e", fontSize: "1rem" }}>
                FREE Alphonso Mango Parfait + Overnight Oats!
              </p>
              <p style={{ fontSize: "0.75rem", color: "var(--lime-accent)", fontWeight: 700, marginTop: 4 }}>
                Code: <strong style={{ textDecoration: "underline" }}>FREEOATS5</strong> (Valid 5 Days)
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
