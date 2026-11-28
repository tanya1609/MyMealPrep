import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Info,
  Scale,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import MealCard from "../components/MealCard";
import { useApp } from "../context/AppContext";
import { meals } from "../data/meals";
import { sumNutrition } from "../utils/helpers";

export default function Nutrition() {
  const { user, plan, savePersonalization } = useApp();

  // BMI & Calorie Calculator State (defaults from user profile if available)
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(user?.weight || 68);
  const [age, setAge] = useState(26);
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState(1.4); // 1.2 = Sedentary, 1.4 = Moderate, 1.6 = Active, 1.8 = Very Active
  const [goal, setGoal] = useState(user?.goal || "Maintain Weight");
  const [savedNote, setSavedNote] = useState(false);

  // BMI Calculation
  const bmiData = useMemo(() => {
    const heightM = heightCm / 100;
    const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

    let category = "Normal Weight";
    let color = "#16a34a"; // green
    let advice = "You are in a healthy weight range. Keep up your balanced meal routine!";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "#3b82f6"; // blue
      advice = "Consider nutrient-dense, protein-rich meals to build lean muscle mass.";
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overweight";
      color = "#f59e0b"; // amber
      advice = "A moderate caloric deficit with fiber-rich whole foods will help achieve optimal health.";
    } else if (bmi >= 30) {
      category = "Obese";
      color = "#ef4444"; // red
      advice = "Prioritize clean balanced portions, low GI carbs, and consistent daily activity.";
    }

    const minIdealWeight = Math.round(18.5 * (heightM * heightM));
    const maxIdealWeight = Math.round(24.9 * (heightM * heightM));

    // BMR using Mifflin-St Jeor
    let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
    bmr += gender === "male" ? 5 : -161;

    // TDEE
    const tdee = Math.round(bmr * activity);

    // Goal adjustment
    let targetCalories = tdee;
    if (goal === "Weight Loss") targetCalories = Math.max(1200, tdee - 450);
    if (goal === "Weight Gain") targetCalories = tdee + 400;

    // Macros (30% Protein, 45% Carbs, 25% Fat)
    const proteinGrams = Math.round((targetCalories * 0.3) / 4);
    const carbsGrams = Math.round((targetCalories * 0.45) / 4);
    const fatGrams = Math.round((targetCalories * 0.25) / 9);

    return {
      bmi,
      category,
      color,
      advice,
      minIdealWeight,
      maxIdealWeight,
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      proteinGrams,
      carbsGrams,
      fatGrams,
    };
  }, [heightCm, weightKg, age, gender, activity, goal]);

  // Today's Planner Numbers
  const slots = ["Breakfast", "Lunch", "Dinner", "Snack"];
  const plannedLines = slots.flatMap((slot) =>
    (plan?.[slot] || [])
      .map((id) => meals.find((m) => m.id === id))
      .filter(Boolean)
      .map((meal) => ({ slot, meal, qty: 1 }))
  );
  const plannedTotals = sumNutrition(plannedLines);
  const remaining = Math.max(0, bmiData.targetCalories - plannedTotals.calories);

  // Recommendations matched to goal
  const recommendedMeals = useMemo(() => {
    if (goal === "Weight Loss") {
      return meals.filter((m) => m.calories <= 420).slice(0, 3);
    }
    if (goal === "Weight Gain") {
      return meals.filter((m) => m.calories >= 520 || m.protein >= 30).slice(0, 3);
    }
    return meals.slice(0, 3);
  }, [goal]);

  const handleSaveToProfile = () => {
    savePersonalization(weightKg, goal);
    setSavedNote(true);
    setTimeout(() => setSavedNote(false), 3000);
  };

  return (
    <main className="container page">
      {/* Header Banner */}
      <section className="section">
        <div
          style={{
            background: "linear-gradient(135deg, var(--forest-dark), #14422b)",
            borderRadius: "var(--radius-l)",
            padding: "36px 32px",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            boxShadow: "var(--shadow-md)",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <span
              className="badge"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "#86efac",
                borderColor: "rgba(255,255,255,0.2)",
                marginBottom: 12,
              }}
            >
              <Activity size={13} /> SMART NUTRITION & BMI
            </span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.8rem)" }}>
              Calculate Your BMI & Daily Calories
            </h1>
            <p style={{ color: "#a7f3d0", marginTop: 10, fontSize: "1.05rem" }}>
              Get clinically inspired calorie targets, BMI health categorization, and macro splits
              customized for your personal fitness goal.
            </p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(10px)",
              padding: "20px 24px",
              borderRadius: "var(--radius-m)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              textAlign: "center",
              minWidth: 200,
            }}
          >
            <p style={{ fontSize: "0.82rem", color: "#86efac", textTransform: "uppercase", fontWeight: 700 }}>
              Your Target Calories
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "2.8rem", fontWeight: 900, lineHeight: 1.1 }}>
              {bmiData.targetCalories}
            </p>
            <p style={{ fontSize: "0.85rem", color: "#a7f3d0" }}>kcal / day ({goal})</p>
          </div>
        </div>
      </section>

      {/* Main Interactive Calculator Grid */}
      <section className="section grid grid-2" style={{ alignItems: "start", gap: 28 }}>
        {/* Input Parameters Box */}
        <div className="card" style={{ padding: "28px 24px" }}>
          <div className="row between" style={{ marginBottom: 18 }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Scale size={20} color="var(--lime-accent)" />
              Body Metrics
            </h3>
            <span className="small muted">Adjust values to recalculate</span>
          </div>

          <div className="stack" style={{ gap: 18 }}>
            {/* Height Slider & Input */}
            <div className="field">
              <div className="row between">
                <label htmlFor="height">Height: {heightCm} cm</label>
                <span className="small muted">
                  ({Math.floor(heightCm / 30.48)} ft {Math.round((heightCm % 30.48) / 2.54)} in)
                </span>
              </div>
              <input
                id="height"
                type="range"
                min="130"
                max="220"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                style={{ accentColor: "var(--lime-accent)", cursor: "pointer", height: 6 }}
              />
            </div>

            {/* Weight Slider & Input */}
            <div className="field">
              <div className="row between">
                <label htmlFor="weight">Weight: {weightKg} kg</label>
                <span className="small muted">({Math.round(weightKg * 2.20462)} lbs)</span>
              </div>
              <input
                id="weight"
                type="range"
                min="35"
                max="160"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                style={{ accentColor: "var(--lime-accent)", cursor: "pointer", height: 6 }}
              />
            </div>

            {/* Age & Gender */}
            <div className="grid grid-2" style={{ gap: 14 }}>
              <div className="field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  className="input"
                  min="12"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value) || 20)}
                />
              </div>

              <div className="field">
                <label>Gender</label>
                <div className="segmented">
                  <button
                    type="button"
                    className={gender === "male" ? "active" : ""}
                    onClick={() => setGender("male")}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    className={gender === "female" ? "active" : ""}
                    onClick={() => setGender("female")}
                  >
                    Female
                  </button>
                </div>
              </div>
            </div>

            {/* Activity Level */}
            <div className="field">
              <label>Daily Activity Level</label>
              <select
                className="select"
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
              >
                <option value={1.2}>Sedentary (Little or no workout, desk job)</option>
                <option value={1.375}>Lightly Active (Workouts 1-3 times/week)</option>
                <option value={1.55}>Moderately Active (Workouts 3-5 times/week)</option>
                <option value={1.725}>Very Active (Intense sports / workouts 6-7 days)</option>
              </select>
            </div>

            {/* Fitness Goal */}
            <div className="field">
              <label>Your Goal</label>
              <div className="row" style={{ gap: 8 }}>
                {["Weight Loss", "Maintain Weight", "Weight Gain"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`tab ${goal === g ? "active" : ""}`}
                    onClick={() => setGoal(g)}
                    style={{ flex: 1, textAlign: "center" }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {user && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSaveToProfile}
                style={{ marginTop: 6 }}
              >
                {savedNote ? (
                  <>
                    <CheckCircle2 size={16} /> Saved to Your Profile!
                  </>
                ) : (
                  "Update & Save to Profile"
                )}
              </button>
            )}
          </div>
        </div>

        {/* Live BMI & Nutrition Target Results Card */}
        <div className="stack" style={{ gap: 20 }}>
          {/* BMI Gauge Result Box */}
          <div className="card" style={{ padding: "26px 24px", position: "relative" }}>
            <div className="row between">
              <p className="eyebrow">BODY MASS INDEX (BMI)</p>
              <span
                className="badge"
                style={{
                  background: `${bmiData.color}20`,
                  color: bmiData.color,
                  borderColor: bmiData.color,
                  fontWeight: 800,
                }}
              >
                {bmiData.category}
              </span>
            </div>

            <div className="row" style={{ alignItems: "baseline", gap: 14, margin: "16px 0 12px" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "3.4rem",
                  fontWeight: 900,
                  color: bmiData.color,
                  lineHeight: 1,
                }}
              >
                {bmiData.bmi}
              </span>
              <span style={{ fontSize: "1.05rem", fontWeight: 600 }}>kg/m²</span>
            </div>

            {/* Visual Color Scale Bar */}
            <div
              style={{
                height: 10,
                borderRadius: "var(--radius-full)",
                background: "linear-gradient(to right, #3b82f6 0%, #16a34a 35%, #f59e0b 70%, #ef4444 100%)",
                position: "relative",
                margin: "12px 0 20px",
              }}
            >
              {/* Pointer Marker */}
              <div
                style={{
                  position: "absolute",
                  top: -5,
                  left: `${Math.min(96, Math.max(4, ((bmiData.bmi - 15) / 25) * 100))}%`,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: "#ffffff",
                  border: `4px solid ${bmiData.color}`,
                  boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                  transform: "translateX(-50%)",
                  transition: "left 400ms ease",
                }}
              />
            </div>

            <div className="row between small muted" style={{ fontSize: "0.76rem" }}>
              <span>Underweight (&lt;18.5)</span>
              <span>Normal (18.5–24.9)</span>
              <span>Overweight (25–29.9)</span>
              <span>Obese (30+)</span>
            </div>

            <p className="small muted" style={{ marginTop: 14, lineHeight: 1.5 }}>
              <Info size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} />
              {bmiData.advice} Ideal weight for your height is{" "}
              <strong>
                {bmiData.minIdealWeight} kg – {bmiData.maxIdealWeight} kg
              </strong>
              .
            </p>
          </div>

          {/* Daily Caloric & Macro Targets */}
          <div className="card" style={{ padding: "26px 24px" }}>
            <div className="row between" style={{ marginBottom: 14 }}>
              <h3>Recommended Daily Macros</h3>
              <span className="small muted">Target: {bmiData.targetCalories} kcal</span>
            </div>

            <div className="grid grid-3" style={{ gap: 12, marginBottom: 18 }}>
              {/* Protein */}
              <div
                style={{
                  background: "var(--surface-2)",
                  padding: "14px",
                  borderRadius: "var(--radius-m)",
                  border: "1px solid var(--border)",
                  textAlign: "center",
                }}
              >
                <p className="eyebrow" style={{ color: "var(--lime-accent)", marginBottom: 4 }}>
                  PROTEIN
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800 }}>
                  {bmiData.proteinGrams}g
                </p>
                <p className="small muted">30% (Build Lean Muscle)</p>
              </div>

              {/* Carbs */}
              <div
                style={{
                  background: "var(--surface-2)",
                  padding: "14px",
                  borderRadius: "var(--radius-m)",
                  border: "1px solid var(--border)",
                  textAlign: "center",
                }}
              >
                <p className="eyebrow" style={{ color: "var(--sun-gold)", marginBottom: 4 }}>
                  CARBOHYDRATES
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800 }}>
                  {bmiData.carbsGrams}g
                </p>
                <p className="small muted">45% (Energy & Stamina)</p>
              </div>

              {/* Healthy Fats */}
              <div
                style={{
                  background: "var(--surface-2)",
                  padding: "14px",
                  borderRadius: "var(--radius-m)",
                  border: "1px solid var(--border)",
                  textAlign: "center",
                }}
              >
                <p className="eyebrow" style={{ color: "#ec4899", marginBottom: 4 }}>
                  HEALTHY FATS
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800 }}>
                  {bmiData.fatGrams}g
                </p>
                <p className="small muted">25% (Hormone Health)</p>
              </div>
            </div>

            <div className="row between">
              <span className="small muted">Basal Metabolic Rate (BMR): {bmiData.bmr} kcal</span>
              <span className="small muted">TDEE: {bmiData.tdee} kcal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Meals for this Calculated Goal */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">GOAL-ALIGNED DISHES</p>
            <h2>Meals Matching Your {goal} Target</h2>
          </div>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            View All Meals <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-3">
          {recommendedMeals.map((m) => (
            <MealCard key={m.id} meal={m} />
          ))}
        </div>
      </section>

      {/* Today's Planner Tracked Breakdown (if items in planner) */}
      {plannedLines.length > 0 && (
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">YOUR CURRENT PLANNER</p>
              <h2>Today’s Consumed vs Target</h2>
            </div>
            <Link to="/meal-planner" className="btn btn-link small">
              Edit Daily Plan
            </Link>
          </div>

          <div className="card">
            <div className="row between" style={{ marginBottom: 16 }}>
              <div>
                <p style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                  {plannedTotals.calories} / {bmiData.targetCalories} kcal
                </p>
                <p className="muted small">Remaining: {remaining} kcal</p>
              </div>
              <div className="row" style={{ gap: 20 }}>
                <span>
                  Protein: <strong>{plannedTotals.protein}g</strong> / {bmiData.proteinGrams}g
                </span>
                <span>
                  Carbs: <strong>{plannedTotals.carbs}g</strong> / {bmiData.carbsGrams}g
                </span>
                <span>
                  Fat: <strong>{plannedTotals.fat}g</strong> / {bmiData.fatGrams}g
                </span>
              </div>
            </div>

            <div className="progress" style={{ height: 12 }}>
              <span
                style={{
                  width: `${Math.min(100, Math.round((plannedTotals.calories / bmiData.targetCalories) * 100))}%`,
                }}
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
