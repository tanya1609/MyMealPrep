import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingBag, Sparkles } from "lucide-react";
import MealCard from "../components/MealCard";
import { meals } from "../data/meals";
import { useApp } from "../context/AppContext";

export default function Saved() {
  const { saved } = useApp();
  const savedMeals = meals.filter((meal) => saved?.includes(meal.id));

  return (
    <main className="container page">
      {/* Header Banner */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--forest-dark), #14422b)",
          borderRadius: "var(--radius-xl)",
          padding: "36px 40px",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          boxShadow: "var(--shadow-md)",
          border: "1px solid rgba(255,255,255,0.1)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <span
            className="badge"
            style={{
              background: "rgba(239, 68, 68, 0.2)",
              color: "#fca5a5",
              borderColor: "rgba(239, 68, 68, 0.4)",
              marginBottom: 10,
            }}
          >
            <Heart size={14} fill="#ef4444" color="#ef4444" /> YOUR WISHLIST & FAVOURITES
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.7rem)", fontWeight: 800 }}>
            Saved Meals
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            {savedMeals.length > 0
              ? `You have saved ${savedMeals.length} delicious dishes for quick ordering and planning.`
              : "Save your favorite meals by clicking the heart icon on any dish."}
          </p>
        </div>

        <Link to="/explore" className="btn btn-primary btn-sm">
          <ShoppingBag size={15} /> Explore More Meals
        </Link>
      </section>

      {/* Meals Grid or Empty State */}
      {savedMeals.length === 0 ? (
        <div
          className="empty-state"
          style={{
            padding: "56px 24px",
            background: "var(--surface)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: "rgba(239, 68, 68, 0.1)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 18px",
              color: "#ef4444",
            }}
          >
            <Heart size={32} />
          </div>
          <h3 style={{ fontSize: "1.3rem" }}>No favourite meals saved yet</h3>
          <p className="muted small" style={{ marginTop: 8, maxWidth: 440, marginInline: "auto" }}>
            Tap the heart icon on any meal in our menu to save it here for fast re-ordering and
            daily planning.
          </p>
          <Link to="/explore" className="btn btn-primary" style={{ marginTop: 22 }}>
            Browse Menu & Save Meals <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-3">
          {savedMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      )}
    </main>
  );
}
