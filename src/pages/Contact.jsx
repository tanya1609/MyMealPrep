import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";

const faqs = [
  {
    q: "How does the daily meal prep delivery work?",
    a: "Orders placed by 9:00 PM are cooked fresh the next morning and delivered in insulated temperature-controlled packaging by your chosen breakfast or lunch time slot.",
  },
  {
    q: "How accurate are the calorie and macro counts?",
    a: "Every recipe is verified using standardized portion weights and lab nutritional analysis. The numbers displayed reflect actual cooked portions.",
  },
  {
    q: "Can I customize ingredients if I have allergies?",
    a: "Yes! Use our Chef Mode builder to select individual bases, proteins, and greens, or specify special dietary restrictions during checkout.",
  },
  {
    q: "How do I use my 450 MealPoints?",
    a: "MealPoints automatically apply at checkout to provide instant discounts on any order above ₹199.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main className="container page">
      {/* Banner */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, var(--forest-dark), #143e2a)",
          borderRadius: "var(--radius-xl)",
          padding: "36px 40px",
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
              borderColor: "rgba(255,255,255,0.25)",
              marginBottom: 10,
            }}
          >
            <Phone size={13} /> 24/7 CUSTOMER SUPPORT & NUTRITION ASSISTANCE
          </span>
          <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800 }}>
            We're Here to Help You Thrive
          </h1>
          <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
            Have a question about meal plans, delivery, or custom diets? Our team is available 24/7.
          </p>
        </div>
      </section>

      {/* Contact Grid: Form + Info */}
      <div className="grid grid-2" style={{ gap: 32, alignItems: "start" }}>
        {/* Contact Form */}
        <form className="card" onSubmit={handleSubmit} style={{ padding: 32 }}>
          <h3 style={{ marginBottom: 18, display: "flex", alignItems: "center", gap: 8 }}>
            <MessageSquare size={18} color="var(--lime-accent)" />
            Send Us a Message
          </h3>

          <div className="field">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Rahul Sharma"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              className="input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Question about subscription, meal ingredients, etc."
              required
            />
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              className="textarea"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can our kitchen or nutritionist team help you?"
              required
            />
          </div>

          {sent && (
            <div className="form-alert success" style={{ marginTop: 12 }}>
              <CheckCircle2 size={16} />
              Thank you! Your inquiry has been received. Our team will reply within 30 minutes.
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 16 }}>
            <Send size={15} /> Submit Inquiry
          </button>
        </form>

        {/* Contact Info & FAQs */}
        <div className="stack" style={{ gap: 20 }}>
          {/* Quick Contact Info Cards */}
          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ marginBottom: 16 }}>Direct Contacts</h3>
            <div className="stack" style={{ gap: 14 }}>
              <div className="row" style={{ gap: 12 }}>
                <span className="icon-btn" style={{ flexShrink: 0, color: "var(--lime-accent)" }}>
                  <Phone size={18} />
                </span>
                <div>
                  <p style={{ fontWeight: 700 }}>Helpline & WhatsApp</p>
                  <p className="small muted">+91 98765 43210 / 1800-MEALPREP (Toll Free)</p>
                </div>
              </div>

              <div className="row" style={{ gap: 12 }}>
                <span className="icon-btn" style={{ flexShrink: 0, color: "#3b82f6" }}>
                  <Mail size={18} />
                </span>
                <div>
                  <p style={{ fontWeight: 700 }}>Support Email</p>
                  <p className="small muted">care@mymealprep.in / nutrition@mymealprep.in</p>
                </div>
              </div>

              <div className="row" style={{ gap: 12 }}>
                <span className="icon-btn" style={{ flexShrink: 0, color: "var(--sun-gold)" }}>
                  <Clock size={18} />
                </span>
                <div>
                  <p style={{ fontWeight: 700 }}>Kitchen Operating Hours</p>
                  <p className="small muted">Mon – Sun: 6:00 AM – 10:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick FAQs Accordion */}
          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <HelpCircle size={18} color="var(--lime-accent)" />
              Frequently Asked Questions
            </h3>

            <div className="stack" style={{ gap: 14 }}>
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 14px",
                    borderRadius: "var(--radius-s)",
                    background: "var(--surface-2)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--text-primary)" }}>
                    {faq.q}
                  </p>
                  <p className="small muted" style={{ marginTop: 6, lineHeight: 1.5 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
