export function StatCard({ label, value, hint, }) {
    return (<div className="card stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {hint && <p className="muted small">{hint}</p>}
    </div>);
}
export function ProgressBar({ label, value, max, unit = "g", accent = false, }) {
    const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
    return (<div className="stack" style={{ gap: 6 }}>
      <div className="row between">
        <span className="small" style={{ fontWeight: 600 }}>
          {label}
        </span>
        <span className="small muted">
          {Math.round(value)}
          {unit} / {Math.round(max)}
          {unit}
        </span>
      </div>
      <div className={`progress ${accent ? "accent" : ""}`}>
        <span style={{ width: `${pct}%` }}/>
      </div>
    </div>);
}
export function CalorieRing({ consumed, target }) {
    const pct = target > 0 ? Math.min(100, Math.round((consumed / target) * 100)) : 0;
    return (<div className="ring" style={{
            background: `conic-gradient(var(--olive-green) ${pct * 3.6}deg, var(--surface-2) 0deg)`,
        }}>
      <div className="ring-inner">
        <div>
          <p className="stat-value">{pct}%</p>
          <p className="small muted">
            {Math.round(consumed)} / {target} kcal
          </p>
        </div>
      </div>
    </div>);
}
