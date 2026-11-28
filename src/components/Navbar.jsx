import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ChevronDown,
  Crown,
  Flame,
  Heart,
  HelpCircle,
  LogOut,
  Menu,
  Moon,
  PhoneCall,
  ShoppingBag,
  Sparkles,
  Sun,
  Truck,
  User,
  UtensilsCrossed,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { user, theme, toggleTheme, cartCount, logout } = useApp();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function onClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    setUserDropdownOpen(false);
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/home" || path === "/") {
      return location.pathname === "/home" || location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Announcement Bar (with Streak Icon & Free Delivery) */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-item">
            <Truck size={14} />
            <span>
              <strong>FREE DELIVERY</strong> on orders over ₹499
            </span>
          </div>

          {/* Centered Streak Callout */}
          <Link
            to="/streak"
            className="top-bar-item"
            style={{
              color: "#fde68a",
              textDecoration: "none",
              fontWeight: 700,
            }}
            title="View Streak Challenge — Unlock Free Memberships!"
          >
            <Flame size={15} fill="#f59e0b" color="#f59e0b" />
            <span>🔥 5-Day Streak · Gold Membership at Day 15! 👑</span>
          </Link>

          <div className="top-bar-item top-bar-hide-mobile">
            <PhoneCall size={13} />
            <Link to="/contact" style={{ color: "inherit", textDecoration: "none" }}>
              Support 24/7
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="navbar">
        <div className="container navbar-inner">
          <Logo to={user ? "/home" : "/"} />

          <nav className="nav-links" aria-label="Main navigation">
            <Link
              to={user ? "/home" : "/"}
              className={`nav-link ${isActive("/home") || (!user && isActive("/")) ? "active" : ""}`}
            >
              Home
            </Link>
            <Link
              to="/explore"
              className={`nav-link ${isActive("/explore") ? "active" : ""}`}
            >
              Explore Meals
            </Link>
            <Link
              to="/chef-mode"
              className={`nav-link ${isActive("/chef-mode") ? "active" : ""}`}
            >
              Build Meal
            </Link>
            <Link
              to="/meal-planner"
              className={`nav-link ${isActive("/meal-planner") ? "active" : ""}`}
            >
              Meal Planner
            </Link>
            {/* Prominent BMI & Calorie Calculator Link */}
            <Link
              to="/nutrition"
              className={`nav-link ${isActive("/nutrition") || isActive("/bmi-calculator") ? "active" : ""}`}
              style={{
                color: "var(--lime-accent)",
                fontWeight: 700,
              }}
            >
              <Activity size={15} style={{ marginRight: 4 }} />
              BMI & Calories
            </Link>
            <Link
              to="/premium"
              className={`nav-link ${isActive("/premium") ? "active" : ""}`}
              style={{ color: "var(--sun-gold)", fontWeight: 700 }}
            >
              <Crown size={15} style={{ marginRight: 4 }} />
              Premium
            </Link>
            <Link
              to="/about"
              className={`nav-link ${isActive("/about") ? "active" : ""}`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`nav-link ${isActive("/contact") ? "active" : ""}`}
            >
              Contact
            </Link>
          </nav>

          <div className="nav-actions" style={{ marginLeft: "auto" }}>
            {/* Streak Pill Badge */}
            <Link
              to="/streak"
              className="streak-pill"
              title="View Streak Challenge — Gold Membership at Day 15!"
              aria-label="5 Days Active Streak"
            >
              <Flame size={16} fill="#f59e0b" color="#f59e0b" />
              <span>5 Days 🔥</span>
            </Link>

            {/* Saved Wishlist */}
            <Link
              to="/saved"
              className="icon-btn"
              aria-label="Saved Meals"
              title="Favourites"
            >
              <Heart size={18} />
            </Link>

            {/* Cart Icon with Counter */}
            <Link to="/cart" className="icon-btn" aria-label="Cart" title="Cart">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>

            {/* Dark/Light Theme Switcher */}
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* User Profile or Login/Signup */}
            {user ? (
              <div className="dropdown" ref={dropdownRef}>
                <button
                  className="icon-btn"
                  onClick={() => setUserDropdownOpen((o) => !o)}
                  aria-expanded={userDropdownOpen}
                  aria-label="User menu"
                  title="My Account"
                  style={{
                    background: userDropdownOpen ? "var(--surface-2)" : undefined,
                    borderColor: userDropdownOpen ? "var(--lime-accent)" : undefined,
                  }}
                >
                  <User size={18} />
                </button>

                {userDropdownOpen && (
                  <div className="dropdown-panel">
                    <div style={{ padding: "8px 12px 10px" }}>
                      <p style={{ fontWeight: 700, fontSize: "0.95rem" }}>
                        {user.name}
                      </p>
                      <p className="muted small" style={{ fontSize: "0.78rem" }}>
                        {user.email}
                      </p>
                    </div>
                    <div className="divider" style={{ margin: "4px 0" }} />

                    <p className="dropdown-group-title">Account & Plans</p>
                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <User size={15} />
                      Profile & Streaks
                    </Link>
                    <Link
                      to="/orders"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Truck size={15} />
                      Order History
                    </Link>
                    <Link
                      to="/saved"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Heart size={15} />
                      Favourites
                    </Link>
                    <Link
                      to="/premium"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Crown size={15} color="var(--sun-gold)" />
                      Premium Membership
                    </Link>

                    <p className="dropdown-group-title">Quick Actions</p>
                    <Link
                      to="/nutrition"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Activity size={15} color="var(--lime-accent)" />
                      BMI & Calorie Calculator
                    </Link>
                    <Link
                      to="/chef-mode"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <UtensilsCrossed size={15} />
                      Build Custom Meal
                    </Link>
                    <Link
                      to="/contact"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <HelpCircle size={15} />
                      Help & Support
                    </Link>

                    <div className="divider" style={{ margin: "6px 0" }} />
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                      style={{ color: "#ef4444" }}
                    >
                      <LogOut size={15} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">
                Login
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              className="icon-btn hamburger"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="mobile-menu">
            <div className="container">
              <Link
                to={user ? "/home" : "/"}
                className={`nav-link ${isActive("/home") || (!user && isActive("/")) ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/explore"
                className={`nav-link ${isActive("/explore") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Explore Meals
              </Link>
              <Link
                to="/chef-mode"
                className={`nav-link ${isActive("/chef-mode") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Build Meal (Chef Mode)
              </Link>
              <Link
                to="/meal-planner"
                className={`nav-link ${isActive("/meal-planner") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Meal Planner
              </Link>
              <Link
                to="/nutrition"
                className={`nav-link ${isActive("/nutrition") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                📊 BMI & Calorie Calculator
              </Link>
              <Link
                to="/premium"
                className={`nav-link ${isActive("/premium") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                ⭐ Premium Membership
              </Link>
              {user ? (
                <>
                  <Link
                    to="/profile"
                    className={`nav-link ${isActive("/profile") ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    Profile & Streaks (🔥 5 Days — Gold at 15 👑)
                  </Link>
                  <Link
                    to="/orders"
                    className={`nav-link ${isActive("/orders") ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    My Orders
                  </Link>
                  <Link
                    to="/saved"
                    className={`nav-link ${isActive("/saved") ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    Saved Favourites
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
              <Link
                to="/about"
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                Contact & Support
              </Link>

              {user && (
                <button
                  className="btn btn-ghost btn-block"
                  style={{ marginTop: 14, color: "#ef4444" }}
                  onClick={handleLogout}
                >
                  Log out
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
