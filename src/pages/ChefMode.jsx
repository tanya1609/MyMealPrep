import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from "lucide-react";
import { ingredientGroups, ingredients } from "../data/ingredients";
import { rupees } from "../utils/helpers";
import { useApp } from "../context/AppContext";

export default function ChefMode() {
  const [group, setGroup] = useState("Base");
  const [picked, setPicked] = useState([]);
  const [saved, setSaved] = useState("");
  const { addToCart } = useApp();

  const add = (ing) => {
    setSaved("");
    setPicked((list) => {
      const existing = list.find((s) => s.ingredient.id === ing.id);
      if (existing) {
        return list.map((s) =>
          s.ingredient.id === ing.id ? { ...s, qty: s.qty + 1 } : s
        );
      }
      return [...list, { ingredient: ing, qty: 1 }];
    });
  };

  const setQty = (id, qty) =>
    setPicked((list) =>
      qty <= 0
        ? list.filter((s) => s.ingredient.id !== id)
        : list.map((s) => (s.ingredient.id === id ? { ...s, qty } : s))
    );

  const totals = picked.reduce(
    (acc, s) => ({
      calories: acc.calories + s.ingredient.calories * s.qty,
      protein: acc.protein + s.ingredient.protein * s.qty,
      carbs: acc.carbs + s.ingredient.carbs * s.qty,
      fat: acc.fat + s.ingredient.fat * s.qty,
      price: acc.price + s.ingredient.price * s.qty,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, price: 0 }
  );

  const plateItems = picked.flatMap((s) =>
    Array.from({ length: Math.min(s.qty, 3) }, (_, i) => ({
      key: `${s.ingredient.id}-${i}`,
      image: s.ingredient.image,
      name: s.ingredient.name,
    }))
  );

  const visible = ingredients.filter((i) => i.group === group);

  return (
    <main className="container page">
      {/* Header Banner */}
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
              background: "rgba(255,255,255,0.15)",
              color: "#86efac",
              borderColor: "rgba(255,255,255,0.25)",
              marginBottom: 10,
            }}
          >
            <ChefHat size={14} /> CHEF MODE · CUSTOM PLATE BUILDER
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.7rem)", fontWeight: 800 }}>
            Build Your Own Plate
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            Select your preferred bases, proteins, farm vegetables, and healthy sauces.
            Nutrition macros and plate visualization update live.
          </p>
        </div>

        <Link to="/nutrition" className="btn btn-accent btn-sm">
          Check Your Daily Target
        </Link>
      </section>

      {/* Builder 2-Column Grid */}
      <div className="builder">
        {/* Left Column: Ingredients Picker */}
        <div className="stack" style={{ gap: 20 }}>
          {/* Group Tabs */}
          <div className="tabs">
            {ingredientGroups.map((g) => (
              <button
                key={g}
                type="button"
                className={`tab ${group === g ? "active" : ""}`}
                onClick={() => setGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Ingredients Grid */}
          <div className="grid grid-2" style={{ gap: 14 }}>
            {visible.map((ing) => (
              <div key={ing.id} className="ingredient-row">
                <img src={ing.image} alt={ing.name} loading="lazy" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, fontSize: "0.95rem" }}>{ing.name}</p>
                  <p className="muted small" style={{ fontSize: "0.78rem" }}>
                    {ing.calories} kcal · {ing.protein}g protein · {rupees(ing.price)}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => add(ing)}
                  style={{ padding: "6px 14px", fontSize: "0.82rem" }}
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          {/* Currently Selected Ingredients Box */}
          {picked.length > 0 && (
            <div className="card" style={{ padding: 24 }}>
              <div className="row between" style={{ marginBottom: 14 }}>
                <h3 style={{ fontSize: "1.15rem" }}>Your Selected Ingredients ({picked.length})</h3>
                <button
                  type="button"
                  className="btn btn-link small"
                  style={{ color: "#ef4444" }}
                  onClick={() => setPicked([])}
                >
                  Clear All
                </button>
              </div>

              <div className="stack" style={{ gap: 10 }}>
                {picked.map((s) => (
                  <div key={s.ingredient.id} className="ingredient-row between">
                    <img src={s.ingredient.image} alt={s.ingredient.name} loading="lazy" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>{s.ingredient.name}</p>
                      <p className="muted small" style={{ fontSize: "0.76rem" }}>
                        {s.ingredient.group} · {s.ingredient.calories * s.qty} kcal
                      </p>
                    </div>

                    <div className="qty">
                      <button onClick={() => setQty(s.ingredient.id, s.qty - 1)}>−</button>
                      <span>{s.qty}</span>
                      <button onClick={() => setQty(s.ingredient.id, s.qty + 1)}>+</button>
                    </div>

                    <button
                      className="btn btn-link small"
                      style={{ color: "#ef4444", padding: 4 }}
                      onClick={() => setQty(s.ingredient.id, 0)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Column: Live Plate Visualization & Nutrition */}
        <aside className="stack" style={{ gap: 20, position: "sticky", top: 88 }}>
          <div className="card" style={{ padding: 24, textAlign: "center" }}>
            <p className="eyebrow" style={{ justifyContent: "center", marginBottom: 12 }}>
              LIVE PLATE VISUALIZATION
            </p>

            <div className="plate" style={{ maxWidth: 320, margin: "0 auto" }}>
              {plateItems.length === 0 ? (
                <p className="plate-empty">
                  Your plate is currently empty. <br />
                  Select a base to start assembling your custom dish!
                </p>
              ) : (
                plateItems.map((item, index) => {
                  const angle = (index / plateItems.length) * Math.PI * 2;
                  const radius = plateItems.length === 1 ? 0 : 27;
                  const size = plateItems.length > 8 ? 24 : plateItems.length > 4 ? 30 : 38;
                  return (
                    <img
                      key={item.key}
                      className="plate-item"
                      src={item.image}
                      alt={item.name}
                      title={item.name}
                      style={{
                        width: `${size}%`,
                        height: `${size}%`,
                        left: `${50 + Math.cos(angle) * radius - size / 2}%`,
                        top: `${50 + Math.sin(angle) * radius - size / 2}%`,
                      }}
                    />
                  );
                })
              )}
            </div>
          </div>

          {/* Live Nutrition Card */}
          <div
            className="card"
            style={{
              background: "linear-gradient(135deg, var(--forest-dark), #17422c)",
              color: "#ffffff",
              padding: 26,
            }}
          >
            <p className="eyebrow" style={{ color: "#fef08a" }}>
              LIVE NUTRITION TOTALS
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "2.6rem", fontWeight: 900, marginTop: 4 }}>
              {totals.calories} <span style={{ fontSize: "1rem", color: "#a7f3d0" }}>kcal</span>
            </p>

            <div className="grid grid-3" style={{ gap: 10, margin: "14px 0" }}>
              <div style={{ textAlign: "center", background: "rgba(255,255,255,0.08)", padding: 8, borderRadius: 8 }}>
                <p style={{ color: "#86efac", fontSize: "0.72rem", fontWeight: 700 }}>PROTEIN</p>
                <p style={{ fontSize: "1.2rem", fontWeight: 800 }}>{totals.protein}g</p>
              </div>
              <div style={{ textAlign: "center", background: "rgba(255,255,255,0.08)", padding: 8, borderRadius: 8 }}>
                <p style={{ color: "#fde68a", fontSize: "0.72rem", fontWeight: 700 }}>CARBS</p>
                <p style={{ fontSize: "1.2rem", fontWeight: 800 }}>{totals.carbs}g</p>
              </div>
              <div style={{ textAlign: "center", background: "rgba(255,255,255,0.08)", padding: 8, borderRadius: 8 }}>
                <p style={{ color: "#f472b6", fontSize: "0.72rem", fontWeight: 700 }}>FAT</p>
                <p style={{ fontSize: "1.2rem", fontWeight: 800 }}>{totals.fat}g</p>
              </div>
            </div>

            <div className="divider" style={{ background: "rgba(255,255,255,0.15)", margin: "12px 0" }} />

            <div className="row between">
              <span style={{ color: "#a7f3d0", fontSize: "0.92rem" }}>Custom Plate Price</span>
              <span className="price" style={{ color: "#fef08a", fontSize: "1.4rem" }}>
                {rupees(totals.price)}
              </span>
            </div>

            <div className="row" style={{ gap: 10, marginTop: 18 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={picked.length === 0}
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart("grilled-paneer-power-bowl");
                  setSaved("✓ Custom bowl successfully added to your cart!");
                  setTimeout(() => setSaved(""), 3500);
                }}
              >
                <ShoppingBag size={15} /> Add to Cart
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.3)" }}
                disabled={picked.length === 0}
                onClick={() => setPicked([])}
                title="Reset Plate"
              >
                <RotateCcw size={15} />
              </button>
            </div>

            {saved && (
              <p className="small" style={{ color: "#86efac", marginTop: 10, fontWeight: 600 }}>
                {saved}
              </p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
