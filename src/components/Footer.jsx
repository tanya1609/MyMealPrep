import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Heart,
  Instagram,
  Mail,
  ShieldCheck,
  Twitter,
  Youtube,
  Facebook,
} from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Newsletter Subscription Card (GreenBasket Reference) */}
        <div className="footer-newsletter-card">
          <div className="footer-newsletter-text">
            <div className="row" style={{ gap: 10, marginBottom: 4 }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  display: "grid",
                  placeItems: "center",
                  color: "#86efac",
                }}
              >
                <Mail size={18} />
              </span>
              <h3>Stay Healthy, Stay Updated!</h3>
            </div>
            <p>
              Subscribe to get seasonal menus, exclusive membership discounts & healthy nutrition tips.
            </p>
          </div>

          <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="footer-newsletter-input"
              placeholder="Enter your email address…"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ whiteSpace: "nowrap" }}
            >
              {subscribed ? (
                <>
                  <CheckCircle2 size={16} /> Subscribed!
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
        </div>

        {/* Multi-column Directory */}
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col">
            <Logo light to="/" />
            <p
              style={{
                color: "#a7f3d0",
                fontSize: "0.9rem",
                marginTop: 14,
                lineHeight: 1.6,
                maxWidth: 300,
              }}
            >
              Personalized meal prep, chef-crafted recipes, and intelligent nutrition tracking
              designed to fuel your fitness journey every single day.
            </p>
            <div className="footer-social-row">
              <a
                href="#instagram"
                className="footer-social-icon"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
              >
                <Instagram size={17} />
              </a>
              <a
                href="#facebook"
                className="footer-social-icon"
                aria-label="Facebook"
                onClick={(e) => e.preventDefault()}
              >
                <Facebook size={17} />
              </a>
              <a
                href="#twitter"
                className="footer-social-icon"
                aria-label="Twitter"
                onClick={(e) => e.preventDefault()}
              >
                <Twitter size={17} />
              </a>
              <a
                href="#youtube"
                className="footer-social-icon"
                aria-label="YouTube"
                onClick={(e) => e.preventDefault()}
              >
                <Youtube size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/home">Dashboard</Link>
              </li>
              <li>
                <Link to="/explore">Explore Meals</Link>
              </li>
              <li>
                <Link to="/chef-mode">Build a Meal (Chef Mode)</Link>
              </li>
              <li>
                <Link to="/meal-planner">Meal Planner</Link>
              </li>
              <li>
                <Link to="/nutrition">Nutrition & BMI Tracker</Link>
              </li>
              <li>
                <Link to="/premium">Premium Membership</Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="footer-col">
            <h4>Customer Care</h4>
            <ul>
              <li>
                <Link to="/profile">My Account</Link>
              </li>
              <li>
                <Link to="/orders">Track My Orders</Link>
              </li>
              <li>
                <Link to="/saved">Saved Favourites</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Cart</Link>
              </li>
              <li>
                <Link to="/contact">Help & FAQs</Link>
              </li>
              <li>
                <Link to="/contact">24/7 Nutrition Support</Link>
              </li>
            </ul>
          </div>

          {/* About & Trust */}
          <div className="footer-col">
            <h4>Our Mission</h4>
            <ul>
              <li>
                <Link to="/about">About MyMealPrep</Link>
              </li>
              <li>
                <Link to="/about">Farm-to-Table Quality</Link>
              </li>
              <li>
                <Link to="/about">Eco-Friendly Packaging</Link>
              </li>
              <li>
                <Link to="/about">Privacy & Terms</Link>
              </li>
              <li>
                <Link to="/contact">Partner with Us</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MyMealPrep. All rights reserved. Eat Fresh, Live Healthy.</p>

          <div className="payment-badges">
            <span className="payment-badge">VISA</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">RuPay</span>
            <span className="payment-badge">UPI</span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                color: "#86efac",
                fontSize: "0.78rem",
                fontWeight: 600,
                marginLeft: 8,
              }}
            >
              <ShieldCheck size={16} /> 256-bit SSL Secure
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
