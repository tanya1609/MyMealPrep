import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Flame, Heart, ShoppingBag, Star } from "lucide-react";
import { rupees } from "../utils/helpers";
import { useApp } from "../context/AppContext";

export default function MealCard({ meal }) {
  const { addToCart, saved, toggleSaved } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const isSaved = saved?.includes(meal.id);

  const handleAddToCart = () => {
    addToCart(meal.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article className="meal-card">
      <div className="thumb">
        <img src={meal.image} alt={meal.name} loading="lazy" />

        {/* Dietary Tag */}
        <span
          className={`badge badge-float ${
            meal.dietaryType === "Veg" ? "badge-veg" : "badge-nonveg"
          }`}
        >
          {meal.dietaryType}
        </span>

        {/* Wishlist Heart Icon */}
        <button
          type="button"
          className={`fav-btn ${isSaved ? "active" : ""}`}
          onClick={() => toggleSaved(meal.id)}
          aria-label={isSaved ? "Remove from favourites" : "Add to favourites"}
          title={isSaved ? "Saved" : "Save meal"}
        >
          <Heart size={18} fill={isSaved ? "#ef4444" : "none"} />
        </button>
      </div>

      <div className="body">
        <div className="row between" style={{ gap: 8 }}>
          <span className="eyebrow">{meal.category}</span>
          <span className="rating-chip">
            <Star size={12} fill="#f59e0b" color="#f59e0b" />
            4.9
          </span>
        </div>

        <h3 className="title">{meal.name}</h3>

        <div className="facts">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <Flame size={14} color="var(--sun-gold)" />
            {meal.calories} kcal
          </span>
          <span>💪 {meal.protein}g protein</span>
          {meal.carbs && <span>🌾 {meal.carbs}g carbs</span>}
        </div>

        <div className="row between" style={{ marginTop: "auto", paddingTop: 4 }}>
          <div>
            <span className="price">{rupees(meal.price)}</span>
            <span className="small muted" style={{ display: "block", fontSize: "0.74rem" }}>
              Per portion
            </span>
          </div>

          <div className="row" style={{ gap: 8 }}>
            <Link to={`/meals/${meal.id}`} className="btn btn-ghost btn-sm">
              Details
            </Link>
            <button
              className={`btn btn-sm ${justAdded ? "btn-forest" : "btn-primary"}`}
              onClick={handleAddToCart}
            >
              {justAdded ? (
                <>
                  <Check size={14} /> Added
                </>
              ) : (
                <>
                  <ShoppingBag size={14} /> Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
