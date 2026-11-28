import { Link } from "react-router-dom";
import {
  Award,
  CheckCircle2,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

export default function About() {
  return (
    <main className="container page">
      {/* Hero Banner */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--forest-dark), #15412b)",
          borderRadius: "var(--radius-xl)",
          padding: "48px 40px",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          boxShadow: "var(--shadow-md)",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <span
            className="badge"
            style={{
              background: "rgba(255,255,255,0.15)",
              color: "#86efac",
              borderColor: "rgba(255,255,255,0.25)",
              marginBottom: 12,
            }}
          >
            <Leaf size={14} /> OUR FARM-TO-TABLE STORY
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 900 }}>
            Nutritious Meals, <br />
            Rooted in Fresh Organic Soil.
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 14, fontSize: "1.1rem", lineHeight: 1.6 }}>
            MyMealPrep was founded with a singular purpose: to make eating healthy, delicious,
            and macro-balanced meals as effortless as tapping a button.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=70"
          alt="Fresh organic harvest"
          style={{
            width: 320,
            height: 220,
            borderRadius: "var(--radius-l)",
            objectFit: "cover",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          }}
        />
      </section>

      {/* 4 Pillars Grid with Photos */}
      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">OUR VALUES</p>
            <h2>What Makes MyMealPrep Different</h2>
          </div>
        </div>

        <div className="grid grid-3" style={{ gap: 24 }}>
          <div className="card" style={{ padding: 28 }}>
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=70"
              alt="Organic farm partners"
              style={{ width: "100%", height: 180, borderRadius: "var(--radius-m)", objectFit: "cover", marginBottom: 18 }}
            />
            <h3 style={{ fontSize: "1.3rem" }}>100% Certified Farm Partnerships</h3>
            <p className="muted small" style={{ marginTop: 8, lineHeight: 1.6 }}>
              We partner directly with 25+ certified organic family farms across Karnataka and Maharashtra.
              No middlemen, no artificial ripening, and zero synthetic pesticides.
            </p>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=70"
              alt="Master chefs preparing healthy meals"
              style={{ width: "100%", height: 180, borderRadius: "var(--radius-m)", objectFit: "cover", marginBottom: 18 }}
            />
            <h3 style={{ fontSize: "1.3rem" }}>Chef-Crafted, Dietitian-Approved</h3>
            <p className="muted small" style={{ marginTop: 8, lineHeight: 1.6 }}>
              Our recipes are jointly designed by certified sports dietitians and five-star culinary chefs.
              Every macro count is lab-verified for precision nutrition.
            </p>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=70"
              alt="Eco-friendly packaging"
              style={{ width: "100%", height: 180, borderRadius: "var(--radius-m)", objectFit: "cover", marginBottom: 18 }}
            />
            <h3 style={{ fontSize: "1.3rem" }}>Eco-Friendly Compostable Boxes</h3>
            <p className="muted small" style={{ marginTop: 8, lineHeight: 1.6 }}>
              Every meal arrives in 100% sugarcane bagasse and plant-derived compostable containers.
              Healthy for your body, and kind to mother earth.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <div className="trust-strip" style={{ margin: "48px 0" }}>
        <div className="trust-item">
          <div className="trust-icon-box">
            <Users size={24} />
          </div>
          <div className="trust-text">
            <h4>15,000+ Foodies</h4>
            <p>Active meal preppers daily</p>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon-box">
            <Leaf size={24} />
          </div>
          <div className="trust-text">
            <h4>25+ Organic Farms</h4>
            <p>Sustainably grown ingredients</p>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon-box">
            <Award size={24} />
          </div>
          <div className="trust-text">
            <h4>4.9 / 5 Rating</h4>
            <p>Rated by fitness trainers</p>
          </div>
        </div>

        <div className="trust-item">
          <div className="trust-icon-box">
            <Truck size={24} />
          </div>
          <div className="trust-text">
            <h4>Express 30 Mins</h4>
            <p>Fresh delivery guarantee</p>
          </div>
        </div>
      </div>
    </main>
  );
}
