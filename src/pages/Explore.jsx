import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flame, Leaf, Sparkles, Utensils } from "lucide-react";
import MealCard from "../components/MealCard";
import { CategoryTabs, DietToggle, SearchBar } from "../components/Filters";
import { meals } from "../data/meals";

export default function Explore() {
  const [query, setQuery] = useState("");
  const [diet, setDiet] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = meals
    .filter((m) => (diet === "All" ? true : m.dietaryType === diet))
    .filter((m) => (category === "All" ? true : m.category === category))
    .filter((m) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });

  return (
    <main className="container page">
      {/* Colorful Header Banner */}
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
            <Leaf size={14} /> 100% FARM FRESH & NUTRITIONIST CERTIFIED
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.7rem)", fontWeight: 800 }}>
            Explore Our Fresh Menu
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            Showing {filtered.length} of {meals.length} dishes crafted to fuel your healthy lifestyle.
          </p>
        </div>

        {/* Quick Craving Highlight Pill */}
        <button
          type="button"
          className="btn btn-accent"
          onClick={() => {
            setCategory("Healthy Cravings");
            setDiet("All");
          }}
          style={{ whiteSpace: "nowrap" }}
        >
          <Sparkles size={16} /> View Healthy Cravings (Guilt-Free)
        </button>
      </section>

      {/* Filter and Search Bar Section */}
      <section className="section stack" style={{ gap: 18 }}>
        <div className="row" style={{ gap: 14 }}>
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search meals, veggies, protein bowls, cravings…"
          />
          <DietToggle value={diet} onChange={setDiet} />
        </div>
        <CategoryTabs value={category} onChange={setCategory} />
      </section>

      {/* Meals Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state" style={{ padding: "48px 24px" }}>
          <p style={{ fontSize: "1.1rem", fontWeight: 600 }}>
            No meals match “{query || category}” with the {diet} filter.
          </p>
          <p className="muted small" style={{ marginTop: 6 }}>
            Try resetting your filters or exploring our full catalog.
          </p>
          <button
            className="btn btn-primary btn-sm"
            style={{ marginTop: 18 }}
            onClick={() => {
              setQuery("");
              setDiet("All");
              setCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((m) => (
            <MealCard key={m.id} meal={m} />
          ))}
        </div>
      )}
    </main>
  );
}
