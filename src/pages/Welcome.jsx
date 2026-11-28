import { Link } from "react-router-dom";
import { Activity, ChefHat, Flame, Heart, Leaf, ShieldCheck, Sparkles, Star, Truck, Utensils, Zap } from "lucide-react";
import Logo from "../components/Logo";

const highlights = [
  "Personalized Nutrition",
  "Fresh Meal Choices",
  "Smart Meal Planning",
  "🔥 5-Day Streaks",
  "100% Organic & Fresh",
];

const features = [
  {
    icon: <ChefHat size={32} />,
    emoji: "👨‍🍳",
    title: "Chef-Crafted Meals",
    desc: "Every dish made by professional chefs using fresh, locally sourced ingredients. No preservatives. No shortcuts.",
    color: "#70ad27",
    bg: "#ecf8e5",
  },
  {
    icon: <Activity size={32} />,
    emoji: "📊",
    title: "Smart Nutrition Tracking",
    desc: "Track your BMI, calories, macros and fitness goals. Our AI recommends meals tailored to your body and goals.",
    color: "#3b82f6",
    bg: "#eff6ff",
  },
  {
    icon: <Flame size={32} />,
    emoji: "🔥",
    title: "Streak Membership Rewards",
    desc: "Eat healthy consistently! Reach a 10-day streak for FREE Silver Membership and a 15-day streak for FREE Gold Membership (valid 20 days)!",
    color: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    icon: <Utensils size={32} />,
    emoji: "🍽️",
    title: "Custom Meal Builder",
    desc: "Mix & match ingredients from our Chef Mode. Build your own healthy plate with macros counted in real time.",
    color: "#8b5cf6",
    bg: "#f3e8ff",
  },
  {
    icon: <Heart size={32} />,
    emoji: "❤️",
    title: "Healthy Cravings",
    desc: "Indulge guilt-free! Browse protein desserts, overnight oats, acai bowls and 100% clean craving satisfiers.",
    color: "#ef4444",
    bg: "#fef2f2",
  },
  {
    icon: <Zap size={32} />,
    emoji: "⚡",
    title: "MealPoints & Vouchers",
    desc: "Earn MealPoints on every order. Redeem them for discounts, unlock scratch cards and get free meals!",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
];

const stats = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "200+", label: "Chef Recipes" },
  { value: "4.9★", label: "Average Rating" },
  { value: "30 min", label: "Avg. Delivery" },
];

const testimonials = [
  {
    name: "Priya S.",
    role: "Fitness Enthusiast",
    text: "MyMealPrep literally changed my life. Lost 8 kgs in 3 months while eating delicious food every day!",
    img: "https://images.unsplash.com/photo-1520810627419-35e592be37f0?w=80&h=80&fit=crop&auto=format",
    rating: 5,
  },
  {
    name: "Arjun M.",
    role: "Working Professional",
    text: "The streak rewards are so motivating! I'm on Day 22 and can't wait for my free gift hamper at Day 30.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    rating: 5,
  },
  {
    name: "Deepika R.",
    role: "Yoga Instructor",
    text: "The BMI calculator + meal suggestions combo is brilliant. I finally found an app that plans around my actual body!",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&auto=format",
    rating: 5,
  },
];

export default function Welcome() {
  return (
    <div style={{ overflowX: "hidden" }}>
      {/* ── Hero Section (same non-scrolling layout, new food photo) ── */}
      <main
        className="hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        {/* Dark gradient overlay */}
        <div
          className="overlay"
          style={{
            background:
              "linear-gradient(180deg, rgba(8, 26, 17, 0.75) 0%, rgba(14, 43, 29, 0.58) 45%, rgba(8, 24, 16, 0.90) 100%)",
          }}
        />

        <div className="hero-content">
          {/* Brand Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <Logo light size="large" to="/" />
          </div>

          <h1>Welcome to MyMealPrep</h1>
          <p className="hero-tagline">Customize Your Meals. Fuel Your Goals.</p>
          <p className="hero-desc">
            Personalized meals, smarter nutrition and effortless healthy eating — built around you.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-accent btn-lg">
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="btn btn-ghost btn-lg"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#ffffff",
                borderColor: "rgba(255,255,255,0.45)",
                backdropFilter: "blur(6px)",
              }}
            >
              Login
            </Link>
            <Link
              to="/nutrition"
              className="btn btn-sm"
              style={{
                background: "rgba(112, 173, 39, 0.35)",
                color: "#a3e635",
                borderColor: "rgba(163, 230, 53, 0.5)",
                backdropFilter: "blur(6px)",
                padding: "12px 20px",
                borderRadius: "var(--radius-full)",
                fontWeight: 700,
              }}
            >
              <Activity size={16} /> Check BMI & Calories
            </Link>
          </div>

          {/* Feature Highlights Pills */}
          <div className="hero-highlights">
            {highlights.map((h) => (
              <span key={h} className="hero-highlight">
                {h}
              </span>
            ))}
          </div>

          {/* Scroll indicator */}
          <div
            style={{
              marginTop: 48,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              opacity: 0.7,
              animation: "fade-up 1s ease infinite alternate",
            }}
          >
            <span style={{ color: "#a3e635", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em" }}>
              SCROLL TO EXPLORE
            </span>
            <div
              style={{
                width: 2,
                height: 32,
                background: "linear-gradient(to bottom, #a3e635, transparent)",
                borderRadius: 4,
              }}
            />
          </div>
        </div>
      </main>

      {/* ── Stats Strip ── */}
      <section
        style={{
          background: "linear-gradient(135deg, #0a2417, #123c28)",
          padding: "36px 0",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
              textAlign: "center",
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                    fontWeight: 900,
                    color: "#a3e635",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </p>
                <p
                  style={{
                    color: "#a7f3d0",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    marginTop: 6,
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section style={{ padding: "80px 0", background: "var(--cream-bg)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 10 }}>
              <Sparkles size={14} /> WHY CHOOSE MYMEALPREP
            </p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900 }}>
              Everything You Need to{" "}
              <span style={{ color: "var(--lime-accent)" }}>Eat Better</span>
            </h2>
            <p
              style={{
                marginTop: 14,
                color: "var(--text-secondary)",
                maxWidth: 540,
                marginInline: "auto",
                fontSize: "1.05rem",
              }}
            >
              From chef-crafted meals to AI nutrition tracking — we've built a complete health ecosystem just for you.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-l)",
                  padding: "28px 24px",
                  boxShadow: "var(--shadow-sm)",
                  transition: "all 240ms ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                  e.currentTarget.style.borderColor = f.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                  e.currentTarget.style.borderColor = "var(--border-color)";
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "var(--radius-m)",
                    background: f.bg,
                    color: f.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    fontSize: "1.6rem",
                  }}
                >
                  {f.emoji}
                </div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: 8, color: "#122017" }}>
                  {f.title}
                </h3>
                <p style={{ color: "#566a5c", fontSize: "0.9rem", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vibrant Meal Photo Banner ── */}
      <section
        style={{
          position: "relative",
          minHeight: 400,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(10,36,23,0.88) 0%, rgba(14,43,29,0.72) 100%)",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 680 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(163, 230, 53, 0.2)",
                borderRadius: "var(--radius-full)",
                padding: "6px 16px",
                color: "#a3e635",
                fontSize: "0.78rem",
                fontWeight: 800,
                letterSpacing: "0.1em",
                border: "1px solid rgba(163, 230, 53, 0.35)",
                marginBottom: 20,
              }}
            >
              <Leaf size={13} /> 100% ORGANIC & FRESH
            </span>
            <h2
              style={{
                color: "#ffffff",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 900,
                lineHeight: 1.15,
              }}
            >
              Real Food. Real Results. <br />
              <span style={{ color: "#a3e635" }}>Zero Compromise.</span>
            </h2>
            <p
              style={{
                color: "#a7f3d0",
                fontSize: "1.05rem",
                lineHeight: 1.65,
                marginTop: 16,
                maxWidth: 520,
              }}
            >
              We partner with local farms to bring you meals that are as nutritious as they are delicious. Every
              ingredient is traceable, sustainable and chef-approved.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap" }}>
              <Link to="/explore" className="btn btn-primary btn-lg">
                Explore Menu <span style={{ fontSize: "1.1rem" }}>→</span>
              </Link>
              <Link
                to="/about"
                className="btn btn-ghost btn-lg"
                style={{
                  color: "#ffffff",
                  borderColor: "rgba(255,255,255,0.4)",
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(6px)",
                }}
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "80px 0", background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 10 }}>
              <Star size={14} /> WHAT OUR COMMUNITY SAYS
            </p>
            <h2 style={{ fontWeight: 900, fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>
              Real People, Real Results 🎉
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {testimonials.map((t) => (
              <div
                key={t.name}
                style={{
                  background: "var(--cream-bg)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-l)",
                  padding: "28px 24px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p
                  style={{
                    color: "#122017",
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    fontStyle: "italic",
                    marginBottom: 20,
                  }}
                >
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    src={t.img}
                    alt={t.name}
                    style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <p style={{ fontWeight: 800, fontSize: "0.92rem", color: "#122017" }}>{t.name}</p>
                    <p style={{ color: "#809687", fontSize: "0.78rem" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust / Delivery Strip ── */}
      <section style={{ padding: "40px 0", background: "var(--cream-bg)", borderTop: "1px solid var(--border-color)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[
              { icon: <Truck size={24} />, title: "Free Delivery", desc: "On orders above ₹499", color: "#70ad27" },
              { icon: <ShieldCheck size={24} />, title: "100% Safe", desc: "FSSAI certified kitchen", color: "#3b82f6" },
              { icon: <Leaf size={24} />, title: "Organic Fresh", desc: "Farm-to-table daily", color: "#22c55e" },
              { icon: <Zap size={24} />, title: "30-Min Delivery", desc: "Hot, fresh, fast", color: "#f59e0b" },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: "#ffffff",
                  borderRadius: "var(--radius-m)",
                  padding: "16px 20px",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "var(--radius-m)",
                    background: item.color + "20",
                    color: item.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontWeight: 800, fontSize: "0.92rem", color: "#122017" }}>{item.title}</p>
                  <p style={{ color: "#809687", fontSize: "0.78rem", marginTop: 2 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA / Footer Teaser ── */}
      <section
        style={{
          padding: "60px 0",
          background: "linear-gradient(135deg, #0a2417, #123c28)",
          textAlign: "center",
        }}
      >
        <div className="container">
          <p className="eyebrow" style={{ justifyContent: "center", color: "#a3e635", marginBottom: 12 }}>
            🤝 GET IN TOUCH
          </p>
          <h2 style={{ color: "#ffffff", fontWeight: 900, fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>
            Have Questions? We're Here!
          </h2>
          <p style={{ color: "#a7f3d0", marginTop: 12, fontSize: "1rem", maxWidth: 500, marginInline: "auto" }}>
            Our support team is available 24/7 to help with meal plans, orders, and anything else.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Contact Us
            </Link>
            <Link to="/signup" className="btn btn-accent btn-lg">
              Sign Up Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
