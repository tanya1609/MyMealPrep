import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Flame,
  Heart,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import MealCard from "../components/MealCard";
import { meals } from "../data/meals";
import { rupees } from "../utils/helpers";
import { useApp } from "../context/AppContext";

export default function MealDetails() {
  const { id } = useParams();
  const meal = meals.find((m) => m.id === id);
  const { addToCart, saved, toggleSaved } = useApp();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  if (!meal) {
    return (
      <main className="container page" style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2>Dish not found</h2>
        <p className="muted" style={{ marginTop: 10 }}>
          We couldn’t find that dish on our active menu.
        </p>
        <Link to="/explore" className="btn btn-primary" style={{ marginTop: 24 }}>
          Browse Fresh Menu
        </Link>
      </main>
    );
  }

  const isSaved = saved?.includes(meal.id);
  const similar = meals
    .filter((m) => m.id !== meal.id && m.category === meal.category)
    .slice(0, 3);

  const macros = [
    { label: "Calories", value: `${meal.calories} kcal`, color: "var(--sun-gold)", icon: Flame },
    { label: "Protein", value: `${meal.protein} g`, color: "var(--lime-accent)", icon: Sparkles },
    { label: "Carbs", value: `${meal.carbs || 38} g`, color: "#3b82f6", icon: CheckCircle2 },
    { label: "Healthy Fats", value: `${meal.fat || 14} g`, color: "#ec4899", icon: ShieldCheck },
  ];

  const handleAddToCart = () => {
    addToCart(meal.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <main className="container page">
      {/* Back link */}
      <Link
        to="/explore"
        className="btn btn-link small"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 20 }}
      >
        <ArrowLeft size={16} /> Back to Menu
      </Link>

      {/* Main Product Showcase Grid */}
      <section className="grid grid-2" style={{ gap: 40, alignItems: "start" }}>
        {/* Left: Food Image Showcase */}
        <div style={{ position: "relative" }}>
          <img
            src={meal.image}
            alt={meal.name}
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              borderRadius: "var(--radius-xl)",
              objectFit: "cover",
              boxShadow: "var(--shadow-lg)",
            }}
          />

          {/* Dietary Badge */}
          <span
            className={`badge badge-float ${
              meal.dietaryType === "Veg" ? "badge-veg" : "badge-nonveg"
            }`}
            style={{ top: 16, left: 16, fontSize: "0.82rem", padding: "6px 14px" }}
          >
            {meal.dietaryType}
          </span>

          {/* Wishlist Heart */}
          <button
            type="button"
            className={`fav-btn ${isSaved ? "active" : ""}`}
            style={{ top: 16, right: 16, width: 44, height: 44 }}
            onClick={() => toggleSaved(meal.id)}
            title={isSaved ? "Saved" : "Save meal"}
          >
            <Heart size={20} fill={isSaved ? "#ef4444" : "none"} />
          </button>
        </div>

        {/* Right: Details & CTAs */}
        <div className="stack" style={{ gap: 18 }}>
          <div className="row between">
            <span className="eyebrow" style={{ fontSize: "0.85rem" }}>
              {meal.category}
            </span>
            <span className="rating-chip" style={{ fontSize: "0.85rem", padding: "4px 10px" }}>
              <Star size={14} fill="#f59e0b" color="#f59e0b" /> 4.9 (120+ ratings)
            </span>
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800 }}>
            {meal.name}
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.6 }}>
            {meal.description}
          </p>

          {/* Macro Breakdown 4 Cards */}
          <div className="grid grid-4" style={{ gap: 10 }}>
            {macros.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="card"
                  style={{
                    padding: "14px 12px",
                    textAlign: "center",
                    borderTop: `3px solid ${m.color}`,
                  }}
                >
                  <p className="stat-label" style={{ fontSize: "0.72rem" }}>
                    {m.label}
                  </p>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 800, marginTop: 4 }}>
                    {m.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ingredients List */}
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>
              FRESH FARM INGREDIENTS
            </p>
            <div className="row" style={{ gap: 8 }}>
              {meal.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="badge"
                  style={{
                    padding: "6px 14px",
                    fontSize: "0.82rem",
                    background: "var(--surface-2)",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  🌱 {ing}
                </span>
              ))}
            </div>
          </div>

          <div className="divider" />

          {/* Pricing & Add to Cart Controls */}
          <div className="row between" style={{ alignItems: "center" }}>
            <div>
              <span className="price" style={{ fontSize: "2rem", fontWeight: 900 }}>
                {rupees(meal.price)}
              </span>
              <span className="small muted" style={{ display: "block" }}>
                Freshly prepared per portion
              </span>
            </div>

            <div className="row" style={{ gap: 12 }}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigate("/chef-mode")}
              >
                <UtensilsCrossed size={16} /> Customize in Chef Mode
              </button>

              <button
                type="button"
                className={`btn btn-lg ${added ? "btn-forest" : "btn-primary"}`}
                onClick={handleAddToCart}
              >
                {added ? (
                  <>
                    <Check size={18} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>

          {added && (
            <div className="form-alert success">
              <CheckCircle2 size={16} />
              Added {meal.name} to your cart.{" "}
              <Link to="/cart" className="btn btn-link small">
                Proceed to Checkout →
              </Link>
            </div>
          )}

          {/* Delivery Trust Note */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              borderRadius: "var(--radius-s)",
              background: "var(--lime-light)",
              color: "var(--accent-text)",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            <Truck size={16} /> Delivered fresh in insulated cold-pack within 30 minutes!
          </div>
        </div>
      </section>

      {/* Similar Dishes */}
      {similar.length > 0 && (
        <section className="section" style={{ marginTop: 64 }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">MORE FROM THIS CATEGORY</p>
              <h2>You Might Also Love</h2>
            </div>
          </div>
          <div className="grid grid-3">
            {similar.map((m) => (
              <MealCard key={m.id} meal={m} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
