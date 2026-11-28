import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Dumbbell,
  Flame,
  Plus,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Utensils,
} from "lucide-react";
import MealCard from "../components/MealCard";
import { CalorieRing, ProgressBar, StatCard } from "../components/Stats";
import { useApp } from "../context/AppContext";
import { meals } from "../data/meals";
import { formatDate, rupees, sumNutrition } from "../utils/helpers";

const homeCategories = [
  {
    name: "Healthy Cravings",
    count: "8+ items",
    img: "https://tse1.mm.bing.net/th/id/OIP.15X-isDZcBhWGDR8Le-BLAHaFl?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    name: "Power Bowls",
    count: "12+ items",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=70",
  },
  {
    name: "Fresh Salads",
    count: "10+ items",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=70",
  },
  {
    name: "Artisan Wraps",
    count: "8+ items",
    img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=70",
  },
  {
    name: "High Protein",
    count: "14+ items",
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=400&q=70",
  },
];

export default function Home() {
  const { user, plan, orders } = useApp();
  const target = user?.target ?? 2100;
  const plannedIds = [...plan.Breakfast, ...plan.Lunch, ...plan.Dinner, ...plan.Snack];
  const plannedLines = plannedIds
    .map((id) => meals.find((m) => m.id === id))
    .filter(Boolean)
    .map((meal) => ({ meal, qty: 1 }));
  const totals = sumNutrition(plannedLines);

  const healthyCravings = meals
    .filter((m) => m.category === "Healthy Cravings")
    .slice(0, 3);

  const recommended = meals
    .filter((m) =>
      user?.goal === "Weight Loss"
        ? m.calories <= 450
        : user?.goal === "Weight Gain"
        ? m.calories >= 500
        : true
    )
    .slice(0, 4);

  return (
    <main className="container page">
      {/* Welcome Hero Card with Warm Photo & Streak Info */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--forest-dark), #15412b)",
          borderRadius: "var(--radius-xl)",
          padding: "36px 40px",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 28,
          boxShadow: "var(--shadow-md)",
          border: "1px solid rgba(255,255,255,0.1)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <div className="row" style={{ gap: 10, marginBottom: 10 }}>
            <span
              className="streak-pill"
              style={{
                background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                color: "#92400e",
              }}
            >
              <Flame size={16} fill="#f59e0b" color="#f59e0b" />
              🔥 5-Day Active Streak!
            </span>

            <span
              className="badge"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#86efac",
                borderColor: "rgba(255,255,255,0.2)",
              }}
            >
              <Crown size={13} color="var(--sun-gold)" /> Gold Member
            </span>
          </div>

          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800 }}>
            Welcome back, {user?.name?.split(" ")[0] || "Health Enthusiast"}!
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            You are on day 5 of your healthy eating journey. 450 MealPoints earned this month!
          </p>

          <div className="row" style={{ gap: 12, marginTop: 22 }}>
            <Link to="/explore" className="btn btn-primary btn-sm">
              <ShoppingBag size={15} /> Order Meals
            </Link>
            <Link to="/nutrition" className="btn btn-accent btn-sm">
              <Activity size={15} /> Check BMI & Calories
            </Link>
            <Link to="/meal-planner" className="btn btn-ghost btn-sm" style={{ color: "#ffffff" }}>
              <Utensils size={15} /> Plan Today
            </Link>
          </div>
        </div>

        {/* Quick Streak & Points Visual Badge */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            backdropFilter: "blur(12px)",
            borderRadius: "var(--radius-l)",
            padding: "24px 28px",
            textAlign: "center",
            minWidth: 220,
          }}
        >
          <div className="row" style={{ justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <Flame size={28} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontSize: "2rem", fontWeight: 900, color: "#fef08a", fontFamily: "var(--font-display)" }}>
              5 Days
            </span>
          </div>
          <p style={{ fontSize: "0.85rem", color: "#d1fae5", fontWeight: 600 }}>Active Health Streak</p>
          <div className="divider" style={{ background: "rgba(255,255,255,0.15)", margin: "12px 0" }} />
          <div className="row between" style={{ fontSize: "0.85rem", color: "#a7f3d0" }}>
            <span>🪙 MealPoints:</span>
            <strong style={{ color: "#ffffff" }}>450 pts</strong>
          </div>
        </div>
      </section>

      {/* 4 Stat Metric Cards with Colorful Icons */}
      <section className="section grid grid-4">
        <div className="card stat-card" style={{ borderColor: "#86efac" }}>
          <div className="row between">
            <span className="stat-label">Daily Target</span>
            <span style={{ color: "var(--lime-accent)" }}>
              <Flame size={18} />
            </span>
          </div>
          <p className="stat-value">{target} kcal</p>
          <p className="muted small">Goal: {user?.goal ?? "Maintain Weight"}</p>
        </div>

        <div className="card stat-card" style={{ borderColor: "#fde68a" }}>
          <div className="row between">
            <span className="stat-label">Planned Today</span>
            <span style={{ color: "var(--sun-gold)" }}>
              <Utensils size={18} />
            </span>
          </div>
          <p className="stat-value">{totals.calories} kcal</p>
          <p className="muted small">{plannedIds.length} meals assigned</p>
        </div>

        <div className="card stat-card" style={{ borderColor: "#93c5fd" }}>
          <div className="row between">
            <span className="stat-label">Protein Target</span>
            <span style={{ color: "#3b82f6" }}>
              <Dumbbell size={18} />
            </span>
          </div>
          <p className="stat-value">{totals.protein} g</p>
          <p className="muted small">Target: {Math.round((target * 0.3) / 4)}g</p>
        </div>

        <div className="card stat-card" style={{ borderColor: "#f472b6" }}>
          <div className="row between">
            <span className="stat-label">Current Weight</span>
            <span style={{ color: "#ec4899" }}>
              <Activity size={18} />
            </span>
          </div>
          <p className="stat-value">{user?.weight ? `${user.weight} kg` : "68 kg"}</p>
          <Link to="/nutrition" className="btn btn-link small" style={{ fontSize: "0.78rem" }}>
            Update in BMI Tracker →
          </Link>
        </div>
      </section>

      {/* Shop by Category Squircle Grid (with Photos) */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">EXPLORE FRESH FOOD</p>
            <h2>Shop by Category</h2>
          </div>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-5">
          {homeCategories.map((c) => (
            <Link key={c.name} to="/explore" className="category-card">
              <img src={c.img} alt={c.name} className="category-card-img" />
              <p className="category-card-name">{c.name}</p>
              <span className="category-card-count">{c.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Interactive Calorie Ring & Meal Plan Summary */}
      <section className="section grid grid-2" style={{ alignItems: "start" }}>
        {/* Calorie Ring & Macro Bars */}
        <div className="card row" style={{ gap: 28, padding: 28 }}>
          <CalorieRing consumed={totals.calories} target={target} />
          <div className="stack" style={{ flex: 1, minWidth: 200, gap: 14 }}>
            <ProgressBar
              label="Protein"
              value={totals.protein}
              max={Math.round((target * 0.3) / 4)}
            />
            <ProgressBar
              label="Carbs"
              value={totals.carbs}
              max={Math.round((target * 0.45) / 4)}
              accent
            />
            <ProgressBar
              label="Healthy Fats"
              value={totals.fat}
              max={Math.round((target * 0.25) / 9)}
            />
            <Link
              to="/nutrition"
              className="btn btn-outline btn-sm"
              style={{ alignSelf: "flex-start", marginTop: 4 }}
            >
              <Activity size={14} /> Full BMI & Nutrition Breakdown
            </Link>
          </div>
        </div>

        {/* Today's Meal Plan Summary */}
        <div className="card" style={{ padding: 28 }}>
          <div className="section-head" style={{ marginBottom: 12 }}>
            <h3>Today’s Meal Plan</h3>
            <Link to="/meal-planner" className="btn btn-link small">
              Edit Plan →
            </Link>
          </div>
          {plannedIds.length === 0 ? (
            <div className="empty-state" style={{ padding: "24px 16px" }}>
              <p>No meals scheduled for today yet.</p>
              <Link to="/meal-planner" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                <Plus size={14} /> Add Meals to Today
              </Link>
            </div>
          ) : (
            ["Breakfast", "Lunch", "Dinner", "Snack"].map((slot) => (
              <div key={slot} className="table-row">
                <span className="eyebrow" style={{ width: 90 }}>
                  {slot}
                </span>
                <span className="small muted">
                  {plan[slot].length
                    ? plan[slot]
                        .map((id) => meals.find((m) => m.id === id)?.name)
                        .filter(Boolean)
                        .join(", ")
                    : "Not planned yet"}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Healthy Cravings Showcase (Guilt-Free Treats) */}
      <section className="section">
        <div className="section-head">
          <div>
            <span
              className="badge"
              style={{
                background: "var(--sun-soft)",
                color: "#92400e",
                borderColor: "#fcd34d",
                marginBottom: 6,
              }}
            >
              GUILT-FREE INDULGENCE
            </span>
            <h2>Healthy Cravings</h2>
          </div>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            View All Cravings <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-3">
          {healthyCravings.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      </section>

      {/* Recommended Meals for Goal */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">MATCHED TO YOUR GOAL ({user?.goal || "FITNESS"})</p>
            <h2>Recommended For You</h2>
          </div>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            Full Menu <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-4">
          {recommended.map((m) => (
            <MealCard key={m.id} meal={m} />
          ))}
        </div>
      </section>

      {/* Recent Orders Strip */}
      <section className="section">
        <div className="section-head">
          <h2>Recent Orders</h2>
          <Link to="/orders" className="btn btn-link small">
            Order History →
          </Link>
        </div>
        {orders.length === 0 ? (
          <div className="empty-state">
            <p>No active orders yet. Your first fresh delivery is just a click away!</p>
            <Link to="/explore" className="btn btn-primary btn-sm" style={{ marginTop: 14 }}>
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="card">
            {orders.slice(0, 3).map((o) => (
              <div key={o.id} className="table-row between">
                <div>
                  <p style={{ fontWeight: 700 }}>{o.id}</p>
                  <p className="muted small">
                    {formatDate(o.date)} · {o.items?.length || 1} item(s)
                  </p>
                </div>
                <span className="badge badge-accent">{o.status}</span>
                <span className="price">{rupees(o.total)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
