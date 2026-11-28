import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Leaf, Sparkles } from "lucide-react";
import Logo from "../components/Logo";
import { useApp } from "../context/AppContext";

export default function SignupPage() {
  const { signup } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "Enter a 10-digit phone number.";
    if (!form.password) next.password = "Password is required.";
    else if (form.password.length < 6) next.password = "Use at least 6 characters.";
    if (form.confirm !== form.password) next.confirm = "Passwords do not match.";

    setErrors(next);
    setAlert("");
    if (Object.keys(next).length > 0) return;

    const res = signup({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,
    });

    if (!res.ok) {
      setAlert(res.message ?? "Unable to create account.");
      return;
    }

    navigate("/nutrition");
  };

  return (
    <main className="auth-wrap">
      {/* Left Visual Column */}
      <aside
        className="auth-visual"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="veil">
          <span
            className="badge"
            style={{
              background: "rgba(112, 173, 39, 0.35)",
              color: "#a3e635",
              borderColor: "rgba(163, 230, 53, 0.5)",
              alignSelf: "flex-start",
              marginBottom: 14,
            }}
          >
            <Leaf size={14} /> JOIN 15,000+ HEALTH ENTHUSIASTS
          </span>
          <h2 style={{ color: "#ffffff", fontSize: "2.4rem", fontWeight: 800, lineHeight: 1.2 }}>
            Meals built around your body, not the other way around.
          </h2>
          <p style={{ color: "#d1fae5", marginTop: 12, fontSize: "1.05rem" }}>
            Sign up today and receive a 10% welcome coupon + 100 free MealPoints on your first order!
          </p>
        </div>
      </aside>

      {/* Right Signup Form */}
      <section className="auth-form">
        <div className="auth-form-inner card" style={{ padding: 36, borderRadius: "var(--radius-xl)" }}>
          <Logo to="/" />
          <h1 style={{ fontSize: "2.1rem", fontWeight: 800, marginTop: 20 }}>Create Your Account</h1>
          <p className="muted small" style={{ marginBottom: 24 }}>
            Join MyMealPrep for personalized nutrition and fresh meal delivery.
          </p>

          {alert && (
            <div className="form-alert error" style={{ marginBottom: 18 }}>
              {alert}
            </div>
          )}

          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                className="input"
                value={form.name}
                onChange={change}
                placeholder="e.g. Ananya Patel"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                className="input"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                inputMode="numeric"
                className="input"
                value={form.phone}
                onChange={change}
                placeholder="10-digit mobile number"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="grid grid-2" style={{ gap: 14 }}>
              <div className="field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className="input"
                  value={form.password}
                  onChange={change}
                  placeholder="At least 6 chars"
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="field">
                <label htmlFor="confirm">Confirm Password</label>
                <input
                  id="confirm"
                  name="confirm"
                  type="password"
                  className="input"
                  value={form.confirm}
                  onChange={change}
                  placeholder="••••••••"
                />
                {errors.confirm && <span className="error-text">{errors.confirm}</span>}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 14 }}>
              Create Account & Continue <ArrowRight size={16} />
            </button>
          </form>

          <p className="muted small" style={{ marginTop: 22, textAlign: "center" }}>
            Already have an account?{" "}
            <Link to="/login" className="btn btn-link small" style={{ fontWeight: 700 }}>
              Log in here →
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
