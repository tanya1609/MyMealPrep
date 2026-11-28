import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Lock, Mail, Phone, Sparkles, User } from "lucide-react";
import Logo from "../components/Logo";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [note, setNote] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(form.phone.trim())) next.phone = "Enter a 10-digit phone number.";
    if (!form.password) next.password = "Password is required.";

    setErrors(next);
    setAlert("");

    if (Object.keys(next).length > 0) return;

    const result = login(form);

    if (!result.ok) {
      setAlert(result.message || "Unable to log in.");
      return;
    }

    navigate("/home");
  };

  return (
    <main className="auth-wrap">
      {/* Left Visual Column with Rich Food Photo */}
      <aside
        className="auth-visual"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=1400&q=80')",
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
            <Sparkles size={13} /> WELCOME BACK TO HEALTH
          </span>
          <h2 style={{ color: "#ffffff", fontSize: "2.4rem", fontWeight: 800, lineHeight: 1.2 }}>
            Nutrition that remembers your goals, every single meal.
          </h2>
          <p style={{ color: "#d1fae5", marginTop: 12, fontSize: "1.05rem" }}>
            Log in to continue your 5-day streak, track your macros, and order freshly prepared meals.
          </p>
        </div>
      </aside>

      {/* Right Form Column */}
      <section className="auth-form">
        <div className="auth-form-inner card" style={{ padding: 36, borderRadius: "var(--radius-xl)" }}>
          <Logo to="/" />
          <h1 style={{ fontSize: "2.1rem", fontWeight: 800, marginTop: 20 }}>Welcome Back</h1>
          <p className="muted small" style={{ marginBottom: 24 }}>
            Enter your account credentials to access your dashboard.
          </p>

          {alert && (
            <div className="form-alert error" style={{ marginBottom: 18 }}>
              {alert}
            </div>
          )}
          {note && (
            <div className="form-alert success" style={{ marginBottom: 18 }}>
              {note}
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
                placeholder="e.g. Rahul Sharma"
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
                placeholder="10-digit number"
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                className="input"
                value={form.password}
                onChange={change}
                placeholder="••••••••"
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 14 }}>
              Log in to MyMealPrep <ArrowRight size={16} />
            </button>
          </form>

          <div className="row between" style={{ marginTop: 22 }}>
            <button
              type="button"
              className="btn btn-link small"
              onClick={() => setNote("Demo password hint: Use the password you registered with.")}
            >
              Forgot password?
            </button>
            <Link to="/signup" className="btn btn-link small" style={{ fontWeight: 700 }}>
              Create an Account →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
