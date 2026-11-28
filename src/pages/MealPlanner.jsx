import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Coffee,
  Flame,
  Moon,
  Plus,
  Sun,
  Trash2,
  Utensils,
  Zap,
} from "lucide-react";
import { DietToggle, SearchBar } from "../components/Filters";
import { useApp } from "../context/AppContext";
import { meals } from "../data/meals";
import { sumNutrition } from "../utils/helpers";

const slotConfigs = {
  Breakfast: { label: "Breakfast", icon: Coffee, color: "#f59e0b", badgeBg: "#fef3c7", time: "8:00 AM - 10:00 AM" },
  Lunch: { label: "Lunch", icon: Sun, color: "var(--lime-accent)", badgeBg: "var(--lime-light)", time: "1:00 PM - 2:30 PM" },
  Dinner: { label: "Dinner", icon: Moon, color: "#8b5cf6", badgeBg: "#ede9fe", time: "7:30 PM - 9:30 PM" },
  Snack: { label: "Snack / Cravings", icon: Zap, color: "#ec4899", badgeBg: "#fce7f3", time: "4:00 PM - 5:30 PM" },
};

const slots = ["Breakfast", "Lunch", "Dinner", "Snack"];

export default function MealPlanner() {
  const { plan, addToPlan, removeFromPlan, user } = useApp();
  const [activeSlot, setActiveSlot] = useState("Breakfast");
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState("All");

  const options = meals
    .filter((m) => (diet === "All" ? true : m.dietaryType === diet))
    .filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()));

  const plannedLines = slots.flatMap((s) =>
    (plan[s] || [])
      .map((id) => meals.find((m) => m.id === id))
      .filter(Boolean)
      .map((meal) => ({ meal, qty: 1 }))
  );

  const totals = sumNutrition(plannedLines);
  const target = user?.target ?? 2100;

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
            <Calendar size={13} /> SMART DAILY NUTRITION SCHEDULE
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.7rem)", fontWeight: 800 }}>
            Daily Meal Planner
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            Build your day meal-by-meal. Nutrition totals auto-sync with your BMI & calorie target.
          </p>
        </div>

        <Link to="/nutrition" className="btn btn-accent btn-sm">
          <Activity size={15} /> View BMI & Calorie Target
        </Link>
      </section>

      {/* 4 Slot Cards with Colorful Badges & Thumbnails */}
      <section className="section grid grid-4">
        {slots.map((s) => {
          const cfg = slotConfigs[s];
          const SlotIcon = cfg.icon;
          const assignedMeals = (plan[s] || [])
            .map((id) => meals.find((m) => m.id === id))
            .filter(Boolean);

          return (
            <div
              key={s}
              className="card"
              style={{
                borderTop: `4px solid ${cfg.color}`,
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div className="row between" style={{ marginBottom: 12 }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 10px",
                    borderRadius: "var(--radius-full)",
                    background: cfg.badgeBg,
                    color: cfg.color,
                    fontWeight: 800,
                    fontSize: "0.82rem",
                  }}
                >
                  <SlotIcon size={14} />
                  {cfg.label}
                </span>

                <button
                  className="btn btn-ghost btn-sm"
                  style={{ padding: "4px 10px", fontSize: "0.75rem" }}
                  onClick={() => setActiveSlot(s)}
                >
                  + Add Dish
                </button>
              </div>

              <p className="small muted" style={{ fontSize: "0.74rem", marginBottom: 12 }}>
                {cfg.time}
              </p>

              {/* Assigned List */}
              <div className="stack" style={{ gap: 10, flex: 1 }}>
                {assignedMeals.length === 0 ? (
                  <p
                    className="muted small"
                    style={{
                      padding: "16px 8px",
                      textAlign: "center",
                      border: "1px dashed var(--border)",
                      borderRadius: "var(--radius-s)",
                    }}
                  >
                    Nothing planned yet. Click '+ Add Dish' below.
                  </p>
                ) : (
                  assignedMeals.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 10px",
                        background: "var(--surface-2)",
                        borderRadius: "var(--radius-s)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <img
                        src={m.image}
                        alt={m.name}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: "var(--radius-xs)",
                          objectFit: "cover",
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontWeight: 700,
                            fontSize: "0.82rem",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {m.name}
                        </p>
                        <p className="small muted" style={{ fontSize: "0.72rem" }}>
                          {m.calories} kcal · {m.protein}g P
                        </p>
                      </div>
                      <button
                        className="btn btn-link"
                        style={{ color: "#ef4444", padding: 2 }}
                        onClick={() => removeFromPlan(s, m.id)}
                        title="Remove"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Daily Total Nutrition Band */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--forest-dark), #16462e)",
          color: "#ffffff",
          borderRadius: "var(--radius-xl)",
          padding: "32px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <div>
          <p className="eyebrow" style={{ color: "#fef08a" }}>
            DAILY PLANNED TOTAL
          </p>
          <div className="row" style={{ alignItems: "baseline", gap: 12, marginTop: 4 }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2.8rem",
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1,
              }}
            >
              {totals.calories}
            </span>
            <span style={{ color: "#a7f3d0", fontSize: "1.1rem" }}>
              / {target} kcal Target
            </span>
          </div>
          <p style={{ color: "#a7f3d0", fontSize: "0.85rem", marginTop: 4 }}>
            {totals.calories > target ? "Caloric Surplus (+)" : "Within Calorie Range"}
          </p>
        </div>

        <div className="row" style={{ gap: 32 }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#86efac", fontSize: "0.78rem", fontWeight: 700 }}>PROTEIN</p>
            <p style={{ fontSize: "1.4rem", fontWeight: 800 }}>{totals.protein} g</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#fde68a", fontSize: "0.78rem", fontWeight: 700 }}>CARBS</p>
            <p style={{ fontSize: "1.4rem", fontWeight: 800 }}>{totals.carbs} g</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#f472b6", fontSize: "0.78rem", fontWeight: 700 }}>FAT</p>
            <p style={{ fontSize: "1.4rem", fontWeight: 800 }}>{totals.fat} g</p>
          </div>
        </div>
      </section>

      {/* Adding to Active Slot Section */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">BROWSE MEALS TO SCHEDULE</p>
            <h2>Adding to {activeSlot}</h2>
          </div>

          <div className="segmented">
            {slots.map((s) => (
              <button
                key={s}
                className={activeSlot === s ? "active" : ""}
                onClick={() => setActiveSlot(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="row" style={{ gap: 14, marginBottom: 20 }}>
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={`Search dishes to add to ${activeSlot}…`}
          />
          <DietToggle value={diet} onChange={setDiet} />
        </div>

        {/* Options Grid */}
        <div className="grid grid-3">
          {options.map((m) => {
            const isAdded = plan[activeSlot]?.includes(m.id);
            return (
              <div key={m.id} className="ingredient-row">
                <img src={m.image} alt={m.name} loading="lazy" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, fontSize: "0.92rem" }}>{m.name}</p>
                  <p className="muted small" style={{ fontSize: "0.76rem" }}>
                    {m.calories} kcal · {m.protein}g P · {m.dietaryType}
                  </p>
                </div>
                <button
                  className={`btn btn-sm ${isAdded ? "btn-forest" : "btn-primary"}`}
                  onClick={() => addToPlan(activeSlot, m.id)}
                  style={{ padding: "6px 14px", fontSize: "0.8rem" }}
                >
                  {isAdded ? (
                    <>
                      <Check size={13} /> Added
                    </>
                  ) : (
                    <>
                      <Plus size={13} /> Add
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
