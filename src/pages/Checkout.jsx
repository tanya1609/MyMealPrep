import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { cartTotals, coupons, rupees } from "../utils/helpers";

export default function Checkout() {
  const { cartLines, address, setAddress, placeOrder, clearCart } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const coupon = new URLSearchParams(location.search).get("coupon") || "";
  const discountPercent = coupons[coupon] || 0;
  const totals = cartTotals(cartLines, discountPercent);

  const [form, setForm] = useState(
    address || {
      fullName: "",
      phone: "",
      house: "",
      street: "",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "",
    }
  );
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const required = ["fullName", "phone", "house", "street", "city", "state", "pincode"];
    if (required.some((key) => !form[key].trim())) {
      setError("Please fill in all delivery address fields.");
      return;
    }

    const order = {
      id: `MMP${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      items: cartLines.map(({ meal, qty }) => ({
        id: meal.id,
        name: meal.name,
        qty,
        price: meal.price,
        image: meal.image,
      })),
      total: totals.total,
      address: form,
      payment: paymentMethod,
      status: "Confirmed",
    };

    setAddress(form);
    placeOrder(order);
    clearCart();
    navigate("/orders");
  };

  if (cartLines.length === 0) {
    return (
      <main className="container page" style={{ textAlign: "center", padding: "64px 20px" }}>
        <h2>Your cart is empty</h2>
        <button
          className="btn btn-primary"
          style={{ marginTop: 20 }}
          onClick={() => navigate("/explore")}
        >
          Explore Fresh Meals
        </button>
      </main>
    );
  }

  return (
    <main className="container page">
      <section className="section">
        <p className="eyebrow">FINAL STEP</p>
        <h1 style={{ marginTop: 6, fontSize: "2.3rem", fontWeight: 800 }}>Delivery & Payment</h1>
        <p className="muted" style={{ marginTop: 6 }}>
          Review your delivery destination and select your preferred payment mode.
        </p>
      </section>

      <div className="grid grid-2" style={{ gap: 36, alignItems: "start" }}>
        {/* Delivery Address Form */}
        <form className="card" onSubmit={submit} style={{ padding: 32 }}>
          <h3 style={{ marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <MapPin size={20} color="var(--lime-accent)" />
            Delivery Address
          </h3>

          <div className="grid grid-2" style={{ gap: 14 }}>
            <div className="field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                className="input"
                value={form.fullName}
                onChange={change}
                placeholder="Receiver's name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                className="input"
                value={form.phone}
                onChange={change}
                placeholder="10-digit mobile number"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="house">Flat / House No. / Building Name</label>
            <input
              id="house"
              name="house"
              className="input"
              value={form.house}
              onChange={change}
              placeholder="e.g. Flat 302, Green Palms Apt"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="street">Street Address / Landmark</label>
            <input
              id="street"
              name="street"
              className="input"
              value={form.street}
              onChange={change}
              placeholder="e.g. 100ft Road, Near Metro Station"
              required
            />
          </div>

          <div className="grid grid-3" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                className="input"
                value={form.city}
                onChange={change}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="state">State</label>
              <input
                id="state"
                name="state"
                className="input"
                value={form.state}
                onChange={change}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="pincode">Pincode</label>
              <input
                id="pincode"
                name="pincode"
                className="input"
                value={form.pincode}
                onChange={change}
                placeholder="560038"
                required
              />
            </div>
          </div>

          <div className="divider" style={{ margin: "22px 0 16px" }} />

          {/* Payment Method Selector */}
          <h3 style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            <Wallet size={20} color="var(--sun-gold)" />
            Payment Method
          </h3>

          <div className="stack" style={{ gap: 10 }}>
            {[
              { id: "UPI", label: "Instant UPI (GPay, PhonePe, Paytm, BHIM)", desc: "Fast & zero contact" },
              { id: "Card", label: "Credit / Debit Card (Visa, MasterCard, RuPay)", desc: "Secure 256-bit gateway" },
              { id: "COD", label: "Cash on Delivery", desc: "Pay cash upon arrival" },
            ].map((pm) => (
              <label
                key={pm.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 16px",
                  borderRadius: "var(--radius-m)",
                  border: `1.5px solid ${paymentMethod === pm.id ? "var(--lime-accent)" : "var(--border)"}`,
                  background: paymentMethod === pm.id ? "var(--lime-light)" : "var(--surface)",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)",
                }}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === pm.id}
                  onChange={() => setPaymentMethod(pm.id)}
                  style={{ accentColor: "var(--lime-accent)" }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--text-primary)" }}>
                    {pm.label}
                  </p>
                  <p className="small muted" style={{ fontSize: "0.78rem" }}>
                    {pm.desc}
                  </p>
                </div>
              </label>
            ))}
          </div>

          {error && <p className="error-text" style={{ marginTop: 12 }}>{error}</p>}

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            style={{ marginTop: 24 }}
          >
            Confirm & Place Order ({rupees(totals.total)})
          </button>
        </form>

        {/* Order Summary on Right with Photos */}
        <aside className="card stack" style={{ padding: 28, gap: 16 }}>
          <h3 style={{ fontSize: "1.25rem" }}>Order Items ({cartLines.length})</h3>

          <div className="stack" style={{ gap: 12, maxHeight: 340, overflowY: "auto", paddingRight: 4 }}>
            {cartLines.map(({ meal, qty }) => (
              <div key={meal.id} className="row between" style={{ alignItems: "center" }}>
                <div className="row" style={{ gap: 12 }}>
                  <img
                    src={meal.image}
                    alt={meal.name}
                    style={{ width: 48, height: 48, borderRadius: "var(--radius-s)", objectFit: "cover" }}
                  />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>{meal.name}</p>
                    <p className="small muted">Qty: {qty} × {rupees(meal.price)}</p>
                  </div>
                </div>
                <strong style={{ fontSize: "0.95rem" }}>{rupees(meal.price * qty)}</strong>
              </div>
            ))}
          </div>

          <div className="divider" />

          <div className="row between small">
            <span>Subtotal</span>
            <span>{rupees(totals.subtotal)}</span>
          </div>
          <div className="row between small">
            <span>Discount</span>
            <span style={{ color: "var(--lime-accent)", fontWeight: 700 }}>
              −{rupees(totals.discount)}
            </span>
          </div>
          <div className="row between small">
            <span>Delivery Fee</span>
            <span>{totals.delivery ? rupees(totals.delivery) : <strong style={{ color: "var(--lime-accent)" }}>FREE</strong>}</span>
          </div>

          <div className="divider" />

          <div className="row between">
            <strong style={{ fontSize: "1.1rem" }}>Total Payable</strong>
            <span className="price" style={{ fontSize: "1.6rem", color: "var(--lime-accent)" }}>
              {rupees(totals.total)}
            </span>
          </div>

          <div
            style={{
              padding: "10px 14px",
              borderRadius: "var(--radius-s)",
              background: "var(--surface-2)",
              color: "var(--text-muted)",
              fontSize: "0.78rem",
              textAlign: "center",
            }}
          >
            <ShieldCheck size={14} style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} />
            256-Bit SSL Encrypted & Protected
          </div>
        </aside>
      </div>
    </main>
  );
}
