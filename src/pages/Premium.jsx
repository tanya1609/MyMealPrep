import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Crown,
  Flame,
  HelpCircle,
  Percent,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import MembershipPaymentModal from "../components/MembershipPaymentModal";
import GoldChatbot from "../components/GoldChatbot";

export default function Premium() {
  const { user, membership, isGold, isSilver } = useApp();
  const [billing, setBilling] = useState("annual"); // "monthly" or "annual"
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [successBanner, setSuccessBanner] = useState("");

  const plans = {
    silver: {
      name: "Silver Wellness",
      tier: "silver",
      monthlyPrice: 499,
      annualPrice: 4788,
    },
    gold: {
      name: "Gold Elite VIP",
      tier: "gold",
      monthlyPrice: 999,
      annualPrice: 9588,
    },
  };

  const handleOpenPayment = (planKey) => {
    setSelectedPlan(plans[planKey]);
    setPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (plan) => {
    setSuccessBanner(
      `🎉 Payment successful! You are now an active ${plan.name} member. Your VIP perks are live!`
    );
    setTimeout(() => {
      // Smooth scroll to the AI Chatbot section if Gold
      if (plan.tier === "gold") {
        document.getElementById("gold-ai-lounge")?.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);
  };

  return (
    <main className="container page">
      {/* Premium Hero Banner */}
      <section className="section" style={{ textAlign: "center", maxWidth: 840, margin: "0 auto 48px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "8px 18px",
            borderRadius: "var(--radius-full)",
            background: "var(--sun-soft)",
            color: "#92400e",
            fontSize: "0.85rem",
            fontWeight: 800,
            marginBottom: 16,
          }}
        >
          <Crown size={16} color="var(--sun-gold)" /> ELEVATE YOUR NUTRITION JOURNEY
        </div>

        <h1 style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)", fontWeight: 900, lineHeight: 1.15 }}>
          MyMealPrep <span style={{ color: "var(--lime-accent)" }}>VIP Membership</span>
        </h1>

        <p style={{ color: "var(--text-secondary)", fontSize: "1.15rem", marginTop: 16, lineHeight: 1.6 }}>
          Unlock unlimited free deliveries, 20% off healthy cravings, custom macro tailoring,
          and direct 24/7 access to your personal AI Nutritionist & Trainer.
        </p>

        {/* Current Active Plan Badge */}
        {membership && membership !== "Free" && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginTop: 18,
              padding: "8px 20px",
              background: "linear-gradient(135deg, #fef3c7, #fde68a)",
              color: "#92400e",
              borderRadius: "var(--radius-full)",
              fontWeight: 800,
              fontSize: "0.9rem",
              border: "1.5px solid #f59e0b",
            }}
          >
            <Sparkles size={16} color="#f59e0b" /> Current Active Plan: {membership}
          </div>
        )}

        {/* Monthly / Annual Billing Toggle */}
        <div style={{ display: "inline-flex", marginTop: 28, background: "var(--surface-2)", padding: 6, borderRadius: "var(--radius-full)", border: "1px solid var(--border)" }}>
          <button
            type="button"
            className={`btn btn-sm ${billing === "monthly" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setBilling("monthly")}
            style={{ border: "none" }}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            className={`btn btn-sm ${billing === "annual" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setBilling("annual")}
            style={{ border: "none" }}
          >
            Annual Billing (Save 20%) 🔥
          </button>
        </div>
      </section>

      {/* Success Notification Alert */}
      {successBanner && (
        <div className="form-alert success" style={{ maxWidth: 760, margin: "0 auto 36px", animation: "fade-up 300ms ease" }}>
          <CheckCircle2 size={20} />
          <span style={{ fontWeight: 700 }}>{successBanner}</span>
        </div>
      )}

      {/* Two Tier Cards: Silver vs Gold */}
      <section className="section grid grid-2" style={{ gap: 32, alignItems: "stretch", maxWidth: 980, margin: "0 auto 64px" }}>
        {/* Silver Plan Card */}
        <div
          className="card"
          style={{
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            border: isSilver ? "2px solid var(--lime-accent)" : "1.5px solid var(--border)",
            borderRadius: "var(--radius-xl)",
            background: "var(--surface)",
            position: "relative",
          }}
        >
          {isSilver && (
            <div
              style={{
                position: "absolute",
                top: -12,
                right: 24,
                background: "var(--lime-accent)",
                color: "#ffffff",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.75rem",
                fontWeight: 800,
              }}
            >
              ✓ CURRENT ACTIVE PLAN
            </div>
          )}

          <span
            className="badge"
            style={{
              alignSelf: "flex-start",
              background: "var(--surface-2)",
              color: "var(--text-secondary)",
              fontWeight: 800,
            }}
          >
            SILVER TIER
          </span>

          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginTop: 14 }}>Silver Wellness</h2>
          <p className="muted small" style={{ marginTop: 4 }}>
            Ideal for individuals starting their healthy routine.
          </p>

          <div style={{ margin: "24px 0 16px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "3rem", fontWeight: 900 }}>
              {billing === "monthly" ? "₹499" : "₹399"}
            </span>
            <span className="muted small"> / month</span>
            {billing === "annual" && (
              <p style={{ color: "var(--lime-accent)", fontSize: "0.8rem", fontWeight: 700, marginTop: 2 }}>
                Billed annually at ₹4,788
              </p>
            )}
          </div>

          <div className="divider" />

          {/* Feature List */}
          <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 32px", display: "grid", gap: 14 }}>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem" }}>
              <CheckCircle2 size={18} color="var(--lime-accent)" />
              <span>5 Free Priority Deliveries per month</span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem" }}>
              <CheckCircle2 size={18} color="var(--lime-accent)" />
              <span>10% Discount on Healthy Cravings snacks</span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem" }}>
              <CheckCircle2 size={18} color="var(--lime-accent)" />
              <span>Standard Meal Planner with calorie logging</span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem" }}>
              <CheckCircle2 size={18} color="var(--lime-accent)" />
              <span>Double MealPoints rewards (2x multiplier)</span>
            </li>
          </ul>

          <button
            type="button"
            className="btn btn-outline"
            style={{ marginTop: "auto", width: "100%" }}
            onClick={() => handleOpenPayment("silver")}
          >
            {isSilver ? "Manage Silver Subscription" : "Choose Silver Plan"}
          </button>
        </div>

        {/* Gold Plan Card (Featured & Distinctive) */}
        <div
          className="card"
          style={{
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            border: "2px solid #f59e0b",
            borderRadius: "var(--radius-xl)",
            background: "linear-gradient(135deg, var(--forest-dark) 0%, #17422c 100%)",
            color: "#ffffff",
            position: "relative",
            boxShadow: "0 14px 40px rgba(18, 60, 40, 0.35)",
          }}
        >
          {/* Glowing Top Floating Pill */}
          <div
            style={{
              position: "absolute",
              top: -14,
              right: 28,
              background: "linear-gradient(135deg, #f59e0b, #d97706)",
              color: "#ffffff",
              padding: "5px 14px",
              borderRadius: "var(--radius-full)",
              fontSize: "0.78rem",
              fontWeight: 800,
              boxShadow: "0 4px 14px rgba(245, 158, 11, 0.4)",
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Sparkles size={13} /> {isGold ? "CURRENT ACTIVE PLAN 👑" : "MOST POPULAR"}
          </div>

          <span
            className="badge"
            style={{
              alignSelf: "flex-start",
              background: "var(--sun-soft)",
              color: "#92400e",
              borderColor: "#fcd34d",
              fontWeight: 800,
            }}
          >
            <Crown size={14} color="var(--sun-gold)" /> GOLD VIP TIER
          </span>

          <h2 style={{ color: "#ffffff", fontSize: "2rem", fontWeight: 800, marginTop: 14 }}>
            Gold Elite VIP
          </h2>
          <p style={{ color: "#a7f3d0", fontSize: "0.92rem", marginTop: 4 }}>
            The ultimate nutrition, chef customization & coaching experience.
          </p>

          <div style={{ margin: "24px 0 16px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "3rem", fontWeight: 900, color: "#fef08a" }}>
              {billing === "monthly" ? "₹999" : "₹799"}
            </span>
            <span style={{ color: "#a7f3d0", fontSize: "0.95rem" }}> / month</span>
            {billing === "annual" && (
              <p style={{ color: "#86efac", fontSize: "0.8rem", fontWeight: 700, marginTop: 2 }}>
                Billed annually at ₹9,588 (Includes 2 Months FREE)
              </p>
            )}
          </div>

          <div className="divider" style={{ background: "rgba(255,255,255,0.15)" }} />

          {/* Feature List */}
          <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 32px", display: "grid", gap: 14 }}>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem", color: "#ffffff" }}>
              <CheckCircle2 size={18} color="#86efac" />
              <span>
                <strong>Unlimited FREE Priority Delivery</strong> on every single order
              </span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem", color: "#ffffff" }}>
              <CheckCircle2 size={18} color="#86efac" />
              <span>
                <strong>20% OFF</strong> all Healthy Cravings & protein desserts
              </span>
            </li>
            <li
              className="row"
              style={{
                gap: 10,
                fontSize: "0.92rem",
                color: "#fef08a",
                background: "rgba(254, 240, 138, 0.12)",
                padding: "8px 12px",
                borderRadius: "var(--radius-s)",
                border: "1px dashed rgba(254, 240, 138, 0.4)",
              }}
            >
              <Bot size={18} color="#fef08a" />
              <span>
                <strong>Gold AI Personal Trainer & Nutritionist</strong> (24/7 coaching unlocked)
              </span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem", color: "#ffffff" }}>
              <CheckCircle2 size={18} color="#86efac" />
              <span>Custom Chef Mode Plate Builder with no ingredient surcharges</span>
            </li>
            <li className="row" style={{ gap: 10, fontSize: "0.92rem", color: "#ffffff" }}>
              <CheckCircle2 size={18} color="#86efac" />
              <span>Triple MealPoints multiplier (3x reward points)</span>
            </li>
          </ul>

          <button
            type="button"
            className="btn btn-accent btn-lg"
            style={{ marginTop: "auto", width: "100%", fontWeight: 800 }}
            onClick={() => handleOpenPayment("gold")}
          >
            <Crown size={18} /> {isGold ? "Manage Gold VIP Plan" : "Join Gold VIP & Unlock Chatbot"}
          </button>
        </div>
      </section>

      {/* ── Gold VIP AI Personal Trainer & Nutritionist Lounge (Chatbot) ── */}
      <section
        id="gold-ai-lounge"
        className="section"
        style={{
          background: "linear-gradient(135deg, #183827 0%, #0d281a 100%)",
          borderRadius: "var(--radius-xl)",
          padding: "44px 40px",
          color: "#ffffff",
          boxShadow: "0 18px 50px rgba(13, 40, 26, 0.45)",
          border: "2px solid rgba(245, 158, 11, 0.45)",
          marginBottom: 64,
        }}
      >
        <div className="row between" style={{ alignItems: "flex-start", flexWrap: "wrap", gap: 24, marginBottom: 32 }}>
          <div style={{ maxWidth: 640 }}>
            <div className="row" style={{ gap: 8, marginBottom: 8 }}>
              <span
                className="badge"
                style={{
                  background: "var(--sun-soft)",
                  color: "#92400e",
                  borderColor: "#fcd34d",
                  fontWeight: 800,
                }}
              >
                <Crown size={14} color="var(--sun-gold)" /> EXCLUSIVE GOLD VIP FEATURE
              </span>
              <span
                className="badge"
                style={{
                  background: "rgba(34, 197, 94, 0.2)",
                  color: "#86efac",
                  borderColor: "#22c55e",
                  fontWeight: 700,
                }}
              >
                ● 24/7 LIVE AI COACHING
              </span>
            </div>

            <h2 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 900 }}>
              Coach Aarav & Maya AI <br />
              <span style={{ color: "#fef08a" }}>Your Personal Nutritionist & Fitness Trainer</span>
            </h2>

            <p style={{ color: "#a7f3d0", marginTop: 12, fontSize: "1.05rem", lineHeight: 1.6 }}>
              Whether you need a personalized 1,800 kcal fat loss diet chart, optimal post-workout protein
              recommendations, healthy craving substitutions, or fitness routine motivation — your AI coach is
              always ready to help!
            </p>
          </div>

          {!isGold && (
            <button
              type="button"
              className="btn btn-accent btn-lg"
              style={{ fontWeight: 800, padding: "14px 28px" }}
              onClick={() => handleOpenPayment("gold")}
            >
              <Crown size={18} /> Join Gold to Unlock 24/7 Chat
            </button>
          )}
        </div>

        {/* Embedded Gold Chatbot Window */}
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <GoldChatbot embedded={true} onOpenPaymentModal={() => handleOpenPayment("gold")} />
        </div>
      </section>

      {/* Payment Gateway Modal */}
      <MembershipPaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        plan={selectedPlan || plans.gold}
        billing={billing}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </main>
  );
}
