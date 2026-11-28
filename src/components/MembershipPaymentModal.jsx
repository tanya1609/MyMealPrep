import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  HelpCircle,
  Loader2,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function MembershipPaymentModal({
  isOpen,
  onClose,
  plan = {
    name: "Gold Elite VIP",
    tier: "gold",
    monthlyPrice: 799,
    annualPrice: 9588,
  },
  billing = "monthly", // "monthly" | "annual"
  onPaymentSuccess,
}) {
  const { user, upgradeMembership } = useApp();
  const [method, setMethod] = useState("upi"); // "upi" | "card" | "netbanking"
  const [upiOption, setUpiOption] = useState("qr"); // "qr" | "id"
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState(user?.name || "");
  const [selectedBank, setSelectedBank] = useState("HDFC");

  // Flow states: "form" -> "processing" -> "success"
  const [flowState, setFlowState] = useState("form");
  const [processStep, setProcessStep] = useState(0);

  if (!isOpen) return null;

  const isAnnual = billing === "annual";
  const basePrice = isAnnual ? plan.annualPrice : plan.monthlyPrice;
  const discount = Math.round(basePrice * 0.1); // Special 10% welcome bonus discount
  const finalPrice = basePrice - discount;

  const handlePay = (e) => {
    e.preventDefault();
    setFlowState("processing");
    setProcessStep(1);

    setTimeout(() => {
      setProcessStep(2);
    }, 1200);

    setTimeout(() => {
      setProcessStep(3);
    }, 2400);

    setTimeout(() => {
      upgradeMembership(plan.name);
      setFlowState("success");
      if (onPaymentSuccess) {
        onPaymentSuccess(plan);
      }
    }, 3600);
  };

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(" ") || val;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length >= 2) {
      setCardExpiry(`${val.slice(0, 2)}/${val.slice(2)}`);
    } else {
      setCardExpiry(val);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(10, 16, 12, 0.78)",
        backdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "center",
        padding: "20px 16px",
        overflowY: "auto",
        animation: "fade-in 250ms ease",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && flowState !== "processing") {
          onClose();
        }
      }}
    >
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: flowState === "success" ? 540 : 660,
          background: "var(--surface)",
          borderRadius: "var(--radius-xl)",
          border: "2px solid rgba(245, 158, 11, 0.4)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.45)",
          position: "relative",
          overflow: "hidden",
          animation: "slide-up 300ms ease",
        }}
      >
        {/* Top Gold Foil Accent Header */}
        <div
          style={{
            height: 6,
            background: "linear-gradient(90deg, #f59e0b, #84cc16, #f59e0b)",
          }}
        />

        {/* ── State 1 & 2: Form or Processing ── */}
        {flowState !== "success" ? (
          <div style={{ padding: "28px 32px" }}>
            {/* Modal Header */}
            <div className="row between" style={{ alignItems: "flex-start", marginBottom: 20 }}>
              <div>
                <div className="row" style={{ gap: 8, marginBottom: 4 }}>
                  <span
                    className="badge"
                    style={{
                      background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                      color: "#92400e",
                      fontWeight: 800,
                      borderColor: "#f59e0b",
                    }}
                  >
                    <Crown size={13} color="#f59e0b" /> SECURE VIP CHECKOUT
                  </span>
                  <span className="small muted" style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                    <Lock size={12} /> 256-Bit SSL Encrypted
                  </span>
                </div>
                <h2 style={{ fontSize: "1.65rem", fontWeight: 800 }}>
                  Upgrade to {plan.name}
                </h2>
              </div>

              {flowState === "form" && (
                <button
                  onClick={onClose}
                  className="icon-btn"
                  style={{ borderRadius: "50%" }}
                  aria-label="Close checkout"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Plan Price & Breakdown Summary Bar */}
            <div
              style={{
                background: "var(--surface-2)",
                borderRadius: "var(--radius-l)",
                padding: "16px 20px",
                border: "1px solid var(--border)",
                marginBottom: 24,
              }}
            >
              <div className="row between" style={{ alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 800, fontSize: "1.05rem" }}>
                    {plan.name} ({isAnnual ? "Annual Billing" : "Monthly Billing"})
                  </p>
                  <p className="small muted" style={{ marginTop: 2 }}>
                    Includes 24/7 AI Trainer, unlimited free delivery & 20% off snacks
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p className="small muted" style={{ textDecoration: "line-through" }}>
                    ₹{basePrice}
                  </p>
                  <p
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: "var(--lime-accent)",
                      lineHeight: 1,
                    }}
                  >
                    ₹{finalPrice}
                  </p>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      background: "var(--lime-light)",
                      color: "var(--accent-text)",
                      padding: "2px 6px",
                      borderRadius: 4,
                      fontWeight: 700,
                    }}
                  >
                    SAVE ₹{discount}
                  </span>
                </div>
              </div>
            </div>

            {/* If Processing Payment */}
            {flowState === "processing" ? (
              <div
                style={{
                  padding: "48px 20px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ position: "relative", marginBottom: 24 }}>
                  <Loader2
                    size={64}
                    color="var(--lime-accent)"
                    style={{ animation: "spin 1.2s linear infinite" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Crown size={22} color="var(--sun-gold)" />
                  </div>
                </div>

                <h3 style={{ fontSize: "1.4rem", fontWeight: 800 }}>
                  {processStep === 1 && "Connecting to Secure Bank Gateway..."}
                  {processStep === 2 && "Authenticating Payment..."}
                  {processStep === 3 && "Verifying VIP Membership Activation..."}
                </h3>

                <p className="small muted" style={{ marginTop: 8, maxWidth: 380 }}>
                  Please do not refresh or close this window while we securely confirm your payment of ₹{finalPrice}.
                </p>

                <div
                  style={{
                    width: "100%",
                    maxWidth: 320,
                    height: 6,
                    borderRadius: 99,
                    background: "var(--surface-2)",
                    marginTop: 24,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: processStep === 1 ? "35%" : processStep === 2 ? "70%" : "95%",
                      background: "linear-gradient(90deg, var(--lime-accent), #f59e0b)",
                      borderRadius: 99,
                      transition: "width 800ms ease",
                    }}
                  />
                </div>
              </div>
            ) : (
              /* Payment Options Form */
              <form onSubmit={handlePay}>
                {/* Payment Method Selector Tabs */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 8,
                    marginBottom: 20,
                  }}
                >
                  {[
                    { id: "upi", icon: <Smartphone size={16} />, label: "Instant UPI" },
                    { id: "card", icon: <CreditCard size={16} />, label: "Credit/Debit Card" },
                    { id: "netbanking", icon: <Wallet size={16} />, label: "Net Banking" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className="btn"
                      style={{
                        padding: "10px 8px",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        background: method === m.id ? "var(--lime-light)" : "var(--surface-2)",
                        color: method === m.id ? "var(--accent-text)" : "var(--text-secondary)",
                        border: `1.5px solid ${method === m.id ? "var(--lime-accent)" : "var(--border)"}`,
                        borderRadius: "var(--radius-m)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      {m.icon} {m.label}
                    </button>
                  ))}
                </div>

                {/* ── Method 1: UPI Tab ── */}
                {method === "upi" && (
                  <div className="stack" style={{ gap: 14 }}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button
                        type="button"
                        onClick={() => setUpiOption("qr")}
                        className={`btn btn-sm ${upiOption === "qr" ? "btn-primary" : "btn-ghost"}`}
                        style={{ flex: 1 }}
                      >
                        <QrCode size={15} /> Scan UPI QR
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiOption("id")}
                        className={`btn btn-sm ${upiOption === "id" ? "btn-primary" : "btn-ghost"}`}
                        style={{ flex: 1 }}
                      >
                        <Smartphone size={15} /> Enter UPI ID
                      </button>
                    </div>

                    {upiOption === "qr" ? (
                      <div
                        style={{
                          textAlign: "center",
                          padding: "18px",
                          background: "var(--surface-2)",
                          borderRadius: "var(--radius-m)",
                          border: "1px dashed var(--border)",
                        }}
                      >
                        {/* Mock QR Canvas */}
                        <div
                          style={{
                            width: 140,
                            height: 140,
                            background: "#ffffff",
                            padding: 10,
                            borderRadius: "var(--radius-m)",
                            margin: "0 auto 12px",
                            display: "grid",
                            placeItems: "center",
                            border: "1px solid #e5e7eb",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                          }}
                        >
                          <svg viewBox="0 0 100 100" width="120" height="120">
                            {/* Simple QR pattern mockup */}
                            <rect x="0" y="0" width="30" height="30" fill="#1b3826" />
                            <rect x="5" y="5" width="20" height="20" fill="#ffffff" />
                            <rect x="10" y="10" width="10" height="10" fill="#1b3826" />

                            <rect x="70" y="0" width="30" height="30" fill="#1b3826" />
                            <rect x="75" y="5" width="20" height="20" fill="#ffffff" />
                            <rect x="80" y="10" width="10" height="10" fill="#1b3826" />

                            <rect x="0" y="70" width="30" height="30" fill="#1b3826" />
                            <rect x="5" y="75" width="20" height="20" fill="#ffffff" />
                            <rect x="10" y="80" width="10" height="10" fill="#1b3826" />

                            <rect x="36" y="10" width="10" height="20" fill="#1b3826" />
                            <rect x="52" y="5" width="12" height="14" fill="#1b3826" />
                            <rect x="42" y="38" width="16" height="16" fill="#84cc16" />
                            <rect x="12" y="44" width="16" height="12" fill="#1b3826" />
                            <rect x="72" y="44" width="18" height="12" fill="#1b3826" />
                            <rect x="40" y="65" width="14" height="25" fill="#1b3826" />
                            <rect x="62" y="72" width="25" height="14" fill="#1b3826" />
                          </svg>
                        </div>
                        <p style={{ fontWeight: 800, fontSize: "0.92rem" }}>
                          Scan using GPay, PhonePe, Paytm or BHIM
                        </p>
                        <p className="small muted" style={{ fontSize: "0.78rem", marginTop: 2 }}>
                          UPI Ref: <strong>mymealprep.vip@icici</strong>
                        </p>
                      </div>
                    ) : (
                      <div className="field">
                        <label htmlFor="upiId">Virtual Payment Address (VPA / UPI ID)</label>
                        <input
                          id="upiId"
                          className="input"
                          placeholder="e.g. mobileNumber@okaxis or name@upi"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          required={upiOption === "id"}
                        />
                        <span className="small muted" style={{ marginTop: 4, display: "block" }}>
                          A payment prompt will be dispatched to your UPI application.
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* ── Method 2: Card Tab ── */}
                {method === "card" && (
                  <div className="stack" style={{ gap: 12 }}>
                    <div className="field">
                      <label htmlFor="cardNum">Card Number</label>
                      <div style={{ position: "relative" }}>
                        <input
                          id="cardNum"
                          className="input"
                          placeholder="4532 •••• •••• 8892"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          required={method === "card"}
                        />
                        <CreditCard
                          size={18}
                          color="var(--text-muted)"
                          style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)" }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-2" style={{ gap: 12 }}>
                      <div className="field">
                        <label htmlFor="cardExpiry">Valid Thru (MM/YY)</label>
                        <input
                          id="cardExpiry"
                          className="input"
                          placeholder="08/29"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          required={method === "card"}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="cardCvv">CVV / CVC</label>
                        <input
                          id="cardCvv"
                          type="password"
                          maxLength={3}
                          className="input"
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                          required={method === "card"}
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="cardHolder">Name on Card</label>
                      <input
                        id="cardHolder"
                        className="input"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required={method === "card"}
                      />
                    </div>
                  </div>
                )}

                {/* ── Method 3: Net Banking Tab ── */}
                {method === "netbanking" && (
                  <div className="stack" style={{ gap: 12 }}>
                    <label style={{ fontWeight: 700, fontSize: "0.88rem" }}>
                      Select Your Preferred Bank
                    </label>
                    <div className="grid grid-2" style={{ gap: 10 }}>
                      {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Bank", "Other Banks"].map(
                        (b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setSelectedBank(b)}
                            className="btn btn-ghost"
                            style={{
                              justifyContent: "flex-start",
                              border: `1.5px solid ${selectedBank === b ? "var(--lime-accent)" : "var(--border)"}`,
                              background: selectedBank === b ? "var(--lime-light)" : "var(--surface-2)",
                              color: selectedBank === b ? "var(--accent-text)" : "inherit",
                              fontWeight: 700,
                              fontSize: "0.85rem",
                              padding: "10px 14px",
                            }}
                          >
                            <span style={{ fontSize: "1.1rem" }}>🏛️</span> {b}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Security Guarantee Note */}
                <div
                  className="row"
                  style={{
                    gap: 8,
                    marginTop: 18,
                    padding: "8px 12px",
                    background: "rgba(112, 173, 39, 0.08)",
                    borderRadius: "var(--radius-s)",
                    border: "1px solid rgba(112, 173, 39, 0.2)",
                  }}
                >
                  <ShieldCheck size={16} color="var(--lime-accent)" />
                  <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    30-Day Money Back Guarantee · Auto-cancel anytime from profile
                  </span>
                </div>

                {/* Submit Payment CTA */}
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  style={{
                    width: "100%",
                    marginTop: 20,
                    fontWeight: 800,
                    fontSize: "1.05rem",
                    boxShadow: "0 8px 24px rgba(112, 173, 39, 0.35)",
                  }}
                >
                  Pay ₹{finalPrice} & Activate {plan.name} <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>
        ) : (
          /* ── State 3: Payment Success & Chatbot Unlock Celebration ── */
          <div style={{ padding: "40px 32px", textAlign: "center" }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #dcfce7, #86efac)",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 18px",
                boxShadow: "0 0 30px rgba(134, 239, 172, 0.6)",
                border: "2px solid #22c55e",
              }}
            >
              <CheckCircle2 size={44} color="#15803d" />
            </div>

            <span
              className="badge"
              style={{
                background: "var(--sun-soft)",
                color: "#92400e",
                borderColor: "#fcd34d",
                fontWeight: 800,
                marginBottom: 8,
              }}
            >
              <Crown size={14} color="var(--sun-gold)" /> MEMBERSHIP ACTIVATED
            </span>

            <h2 style={{ fontSize: "2rem", fontWeight: 900, marginTop: 4 }}>
              Welcome to {plan.name}! 🎉
            </h2>

            <p style={{ color: "var(--text-secondary)", marginTop: 8, fontSize: "0.95rem" }}>
              Your payment of <strong>₹{finalPrice}</strong> was successful. Your VIP perks are now live on your account!
            </p>

            {/* Unlocked Benefits Cards */}
            <div
              style={{
                background: "var(--surface-2)",
                borderRadius: "var(--radius-l)",
                padding: "18px 20px",
                border: "1px solid var(--border)",
                margin: "24px 0",
                textAlign: "left",
              }}
            >
              <p className="eyebrow" style={{ color: "var(--lime-accent)", marginBottom: 10 }}>
                YOUR UNLOCKED VIP PERKS
              </p>
              <div className="stack" style={{ gap: 10 }}>
                <div className="row" style={{ gap: 10, fontSize: "0.9rem" }}>
                  <Sparkles size={16} color="#f59e0b" />
                  <span>
                    <strong>Coach Aarav AI Personal Trainer & Nutritionist</strong> (24/7 Unlimited Chat)
                  </span>
                </div>
                <div className="row" style={{ gap: 10, fontSize: "0.9rem" }}>
                  <Check size={16} color="var(--lime-accent)" />
                  <span>Unlimited FREE Priority Delivery on all orders</span>
                </div>
                <div className="row" style={{ gap: 10, fontSize: "0.9rem" }}>
                  <Check size={16} color="var(--lime-accent)" />
                  <span>20% OFF all Healthy Cravings snacks</span>
                </div>
              </div>
            </div>

            <div className="stack" style={{ gap: 10 }}>
              <button
                type="button"
                className="btn btn-accent btn-lg"
                style={{ width: "100%", fontWeight: 800 }}
                onClick={() => {
                  onClose();
                  // Dispatch custom event to open the AI Chatbot immediately
                  window.dispatchEvent(new CustomEvent("open-gold-chatbot"));
                }}
              >
                <Sparkles size={18} /> Launch Coach Aarav AI Chatbot Now
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: "100%" }}
                onClick={onClose}
              >
                Back to Membership Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
