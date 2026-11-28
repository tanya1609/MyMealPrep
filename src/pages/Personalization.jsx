import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import { useApp } from "../context/AppContext";
import { calorieTarget } from "../utils/helpers";
const goals = ["Weight Gain", "Weight Loss", "Maintain Weight"];
function Personalization() {
    const { user, savePersonalization } = useApp();
    const navigate = useNavigate();
    const [weight, setWeight] = useState(user?.weight ? String(user.weight) : "");
    const [goal, setGoal] = useState(user?.goal ?? "Maintain Weight");
    const [error, setError] = useState("");
    const [target, setTarget] = useState(user?.target ?? null);
    const preview = weight && Number(weight) > 0 ? calorieTarget(Number(weight), goal) : null;
    const submit = (e) => {
        e.preventDefault();
        const w = Number(weight);
        if (!weight.trim())
            return setError("Please enter your weight.");
        if (Number.isNaN(w) || w < 25 || w > 250)
            return setError("Enter a weight between 25 and 250 kg.");
        setError("");
        setTarget(savePersonalization(w, goal));
    };
    return (<main className="container page">
      <p className="eyebrow">Step 2 of 2</p>
      <h1 style={{ marginTop: 8 }}>Let’s personalize your nutrition</h1>
      <p className="muted" style={{ marginTop: 10, maxWidth: 540 }}>
        A couple of details help us suggest meals and a daily calorie target that match your goal.
      </p>

      <div className="grid grid-2" style={{ marginTop: 32, alignItems: "start" }}>
        <form className="card" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="weight">Weight (kg)</label>
            <input id="weight" className="input" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 62"/>
            {error && <span className="error-text">{error}</span>}
          </div>

          <div className="field">
            <label>Goal</label>
            <div className="row" style={{ gap: 8 }}>
              {goals.map((g) => (<button key={g} type="button" className={`tab ${goal === g ? "active" : ""}`} onClick={() => setGoal(g)}>
                  {g}
                </button>))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
            Save & calculate
          </button>
        </form>

        <div className="dark-band">
          <p className="eyebrow" style={{ color: "var(--butter-yellow)" }}>
            Your Suggested Daily Calorie Target
          </p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "3.4rem", lineHeight: 1.1, marginTop: 10 }}>
            {target ?? preview ?? "—"}
            <span style={{ fontSize: "1rem", marginLeft: 8 }}>kcal / day</span>
          </p>
          <p className="muted small" style={{ marginTop: 14 }}>
            Based on {weight || "—"} kg with a “{goal}” goal.
          </p>
          <div className="divider" style={{ background: "rgba(255,255,255,.15)" }}/>
          <p className="small muted">This is a general estimate and not medical advice.</p>
          {target && (<button className="btn btn-accent" style={{ marginTop: 18 }} onClick={() => navigate("/home")}>
              Continue to dashboard
            </button>)}
        </div>
      </div>
    </main>);
}
export default Personalization;
