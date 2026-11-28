import { Link } from "react-router-dom";

export default function Logo({ to = "/", size = "default", light = false }) {
  const isLarge = size === "large";
  return (
    <Link
      to={to}
      className={`brand ${light ? "brand-light" : ""} ${isLarge ? "brand-lg" : ""}`}
      aria-label="MyMealPrep home"
    >
      <div className="brand-icon-wrap">
        <svg
          className="brand-icon"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="36" height="36" rx="10" fill="url(#logo_grad)" />
          {/* Bowl & Sprout Graphic */}
          <path
            d="M8 18C8 24.6274 12.4772 30 18 30C23.5228 30 28 24.6274 28 18H8Z"
            fill="#ffffff"
            fillOpacity="0.95"
          />
          <path
            d="M18 18V8C18 8 13 9 12 14C11.2 18 18 18 18 18Z"
            fill="#a3e635"
          />
          <path
            d="M18 18V11C18 11 22 11.5 23 15C23.8 17.8 18 18 18 18Z"
            fill="#fef08a"
          />
          <defs>
            <linearGradient id="logo_grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#15803d" />
              <stop offset="1" stopColor="#047857" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className="brand-text">
        <span className="brand-main">My</span>
        <span className="brand-highlight">Meal</span>
        <span className="brand-main">Prep</span>
      </span>
    </Link>
  );
}
