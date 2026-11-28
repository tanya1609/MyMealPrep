import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Crown,
  Dumbbell,
  Flame,
  HelpCircle,
  Maximize2,
  Minimize2,
  Plus,
  RefreshCw,
  Send,
  ShoppingBag,
  Sparkles,
  User,
  Utensils,
  X,
  Zap,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { meals } from "../data/meals";

// Pre-defined knowledge base & smart responses
const getCoachResponse = (query, userName = "Champion") => {
  const q = query.toLowerCase();

  if (q.includes("protein") || q.includes("muscle") || q.includes("workout") || q.includes("post-workout") || q.includes("gym")) {
    return {
      text: `Hey ${userName}! 💪 For optimal post-workout recovery, target 25g–35g of lean protein within 45 minutes to trigger muscle protein synthesis. Here are my top recommended high-protein meals prepared fresh in our kitchen:`,
      recommendedMeals: [
        meals.find((m) => m.name.toLowerCase().includes("protein") || m.name.toLowerCase().includes("chicken")) || meals[0],
        meals.find((m) => m.name.toLowerCase().includes("bowl") || m.name.toLowerCase().includes("quinoa")) || meals[1],
      ].filter(Boolean),
      workoutTip: "Combine this with 500ml of electrolyte water and 7-8 hours of sleep for peak muscle repair!",
    };
  }

  if (q.includes("weight loss") || q.includes("fat loss") || q.includes("deficit") || q.includes("1800") || q.includes("diet")) {
    return {
      text: `Targeting healthy fat loss, ${userName}? 🥗 The golden rule is a sustained 300–500 kcal deficit while keeping protein high (>1.6g/kg) so you burn fat, not muscle. Here is a balanced day plan from our menu:`,
      recommendedMeals: [
        meals.find((m) => m.category === "Salads" || m.name.toLowerCase().includes("salad")) || meals[0],
        meals.find((m) => m.calories < 400 && m.protein > 15) || meals[2],
      ].filter(Boolean),
      workoutTip: "Aim for 8,000–10,000 daily steps + 3 days of resistance training to preserve lean mass!",
    };
  }

  if (q.includes("craving") || q.includes("sweet") || q.includes("chocolate") || q.includes("dessert") || q.includes("sugar")) {
    return {
      text: `Cravings are totally natural! 🍫 Instead of white sugar and refined fats, enjoy our 100% clean Healthy Cravings line — made with Ecuadorian dark cacao, rolled oats, and fresh fruits with zero processed sugars!`,
      recommendedMeals: [
        meals.find((m) => m.category === "Healthy Cravings") || meals[0],
        meals.find((m) => m.name.toLowerCase().includes("waffle") || m.name.toLowerCase().includes("parfait")) || meals[1],
      ].filter(Boolean),
      workoutTip: "Drinking a warm glass of cinnamon water or green tea before dessert also stabilizes insulin spikes!",
    };
  }

  if (q.includes("streak") || q.includes("15 day") || q.includes("10 day") || q.includes("silver") || q.includes("gold")) {
    return {
      text: `Consistency is your superpower! 🔥 In our Streak Challenge:
• Hit **10 Days** → Unlock **Silver Membership FREE for 20 days** 🥈
• Hit **15 Days** → Unlock **Gold VIP Membership FREE for 20 days** 👑
Log a meal every single day in the Meal Planner or order fresh healthy meals to keep your flame burning!`,
      recommendedMeals: [meals[0]],
      workoutTip: "Set a reminder at 11 AM daily so you never miss logging your streak lunch!",
    };
  }

  if (q.includes("protein requirement") || q.includes("calculate") || q.includes("70kg") || q.includes("weight")) {
    return {
      text: `Let's calculate your daily intake, ${userName}! 🥑
• For **Fat Loss & Maintenance**: 1.6g/kg × 70kg = **112g protein/day**
• For **Muscle Hypertrophy / Athletic Training**: 2.0g/kg × 70kg = **140g protein/day**
Divide this across 4 meals (approx 28g–35g per meal) for maximum absorption!`,
      recommendedMeals: [
        meals.find((m) => m.protein >= 20) || meals[0],
      ],
      workoutTip: "Track this effortlessly using our BMI & Calorie Calculator tab in the navbar!",
    };
  }

  if (q.includes("pre-workout") || q.includes("energy") || q.includes("morning")) {
    return {
      text: `For explosive morning energy without feeling heavy, consume fast-digesting complex carbs 45–60 mins prior to training! Our Golden Oat Waffles or Chia Parfait provide sustained glycogen delivery.`,
      recommendedMeals: [
        meals.find((m) => m.name.toLowerCase().includes("oat") || m.name.toLowerCase().includes("parfait")) || meals[0],
      ],
      workoutTip: "Pair with an espresso or black coffee 30 mins before workout for enhanced focus and fatty acid mobilization!",
    };
  }

  // Default intelligent assistant response
  return {
    text: `Great question, ${userName}! 🌟 As your Gold VIP Coach, I'm here to ensure your daily nutrition aligns with your goals. Eating balanced macros, keeping refined sugar low, and staying consistent with fresh nutrient-dense ingredients is the key to lasting wellness.`,
    recommendedMeals: [meals[0], meals[2]].filter(Boolean),
    workoutTip: "Remember: 80% of body transformation happens in the kitchen, 20% in the gym!",
  };
};

export default function GoldChatbot({ embedded = false, onOpenPaymentModal }) {
  const { user, isGold, addToCart } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [coach, setCoach] = useState("Aarav"); // "Aarav" | "Maya"
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedMealId, setAddedMealId] = useState(null);

  const initialMessage = {
    id: 1,
    sender: "coach",
    time: "Just now",
    text: `Namaste ${user?.name || "Fitness Enthusiast"}! 🌟 I'm Coach ${coach}, your personal 24/7 AI Nutritionist & Fitness Trainer for Gold VIP. I specialize in customized meal planning, macro optimization, craving swaps, and keeping you on track to smash your health goals. How can I help you today?`,
    recommendedMeals: [],
    workoutTip: "Tip: Tap any prompt chip below for immediate expert guidance!",
  };

  const [messages, setMessages] = useState([initialMessage]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen || embedded) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen, embedded]);

  // Listen for global custom event to open the chatbot
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("open-gold-chatbot", handleOpen);
    return () => window.removeEventListener("open-gold-chatbot", handleOpen);
  }, []);

  const handleSend = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      time: "Just now",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getCoachResponse(query, user?.name || "Champion");
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "coach",
          time: "Just now",
          text: response.text,
          recommendedMeals: response.recommendedMeals || [],
          workoutTip: response.workoutTip,
        },
      ]);
      setIsTyping(false);
    }, 700);
  };

  const quickPrompts = [
    { label: "💪 Post-Workout Protein", text: "Suggest high-protein post-workout dinner meals" },
    { label: "🥗 1,800 kcal Fat Loss Plan", text: "Recommend a 1,800 kcal fat loss diet chart" },
    { label: "🍫 Sweet Craving Alternative", text: "I'm craving dessert! Give me a healthy sweet craving swap" },
    { label: "🔥 15-Day Streak Secrets", text: "How do I build and maintain a 15-day streak for Gold membership?" },
    { label: "🥑 Protein for 70kg Weight", text: "Calculate my daily protein requirement for 70kg body weight" },
  ];

  const handleAddMeal = (meal) => {
    addToCart(meal.id, 1);
    setAddedMealId(meal.id);
    setTimeout(() => setAddedMealId(null), 2500);
  };

  // Render chatbot window content
  const renderChatWindow = () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: embedded ? 620 : 540,
        maxHeight: "85vh",
        background: "var(--surface)",
        borderRadius: embedded ? "var(--radius-xl)" : "var(--radius-l)",
        border: embedded ? "2px solid #f59e0b" : "1.5px solid rgba(245, 158, 11, 0.5)",
        boxShadow: embedded ? "0 14px 40px rgba(0,0,0,0.2)" : "0 20px 50px rgba(0,0,0,0.35)",
        overflow: "hidden",
      }}
    >
      {/* ── Chat Header ── */}
      <div
        style={{
          background: "linear-gradient(135deg, #183827 0%, #0d281a 100%)",
          color: "#ffffff",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1.5px solid rgba(245, 158, 11, 0.4)",
        }}
      >
        <div className="row" style={{ gap: 12, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #fef3c7, #fde68a)",
                display: "grid",
                placeItems: "center",
                color: "#92400e",
                fontWeight: 900,
                fontSize: "1.2rem",
                boxShadow: "0 0 14px rgba(245, 158, 11, 0.5)",
              }}
            >
              {coach === "Aarav" ? "🏋️‍♂️" : "🧘‍♀️"}
            </div>
            {/* Online Green Indicator Dot */}
            <span
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#22c55e",
                border: "2px solid #0d281a",
              }}
            />
          </div>

          <div>
            <div className="row" style={{ gap: 6, alignItems: "center" }}>
              <h3 style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 800 }}>
                Coach {coach}
              </h3>
              <span
                className="badge"
                style={{
                  background: "rgba(245, 158, 11, 0.25)",
                  color: "#fef08a",
                  borderColor: "#f59e0b",
                  padding: "1px 7px",
                  fontSize: "0.68rem",
                  fontWeight: 800,
                }}
              >
                <Crown size={10} color="#f59e0b" /> GOLD VIP
              </span>
            </div>
            <p style={{ color: "#a7f3d0", fontSize: "0.74rem", marginTop: 1 }}>
              Personal AI Nutritionist & Fitness Trainer · 24/7 Active
            </p>
          </div>
        </div>

        {/* Coach Selector Switch & Window Controls */}
        <div className="row" style={{ gap: 8, alignItems: "center" }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{
              color: "#fef08a",
              padding: "4px 8px",
              fontSize: "0.72rem",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
            onClick={() => setCoach((c) => (c === "Aarav" ? "Maya" : "Aarav"))}
            title="Switch Coach Persona"
          >
            Switch to {coach === "Aarav" ? "Maya 🧘‍♀️" : "Aarav 🏋️‍♂️"}
          </button>

          {!embedded && (
            <>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 30, height: 30, color: "#ffffff", background: "rgba(255,255,255,0.1)" }}
                onClick={() => setIsMinimized((m) => !m)}
                title={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
              </button>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 30, height: 30, color: "#ffffff", background: "rgba(255,255,255,0.1)" }}
                onClick={() => setIsOpen(false)}
                title="Close Chat"
              >
                <X size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Chat Messages Body ── */}
      <div
        style={{
          flex: 1,
          padding: "18px 20px",
          overflowY: "auto",
          background: "var(--surface)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: msg.sender === "user" ? "flex-end" : "flex-start",
              animation: "fade-up 200ms ease",
            }}
          >
            <div
              style={{
                maxWidth: "85%",
                padding: "12px 16px",
                borderRadius:
                  msg.sender === "user"
                    ? "16px 16px 4px 16px"
                    : "16px 16px 16px 4px",
                background:
                  msg.sender === "user"
                    ? "var(--lime-accent)"
                    : "var(--surface-2)",
                color:
                  msg.sender === "user"
                    ? "#ffffff"
                    : "inherit",
                border: msg.sender === "user" ? "none" : "1px solid var(--border)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                fontSize: "0.92rem",
                lineHeight: 1.55,
                whiteSpace: "pre-line",
              }}
            >
              {msg.text}

              {/* Recommended Meals Cards Embedded inside Coach Response */}
              {msg.recommendedMeals && msg.recommendedMeals.length > 0 && (
                <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: msg.sender === "user" ? "#ffffff" : "var(--lime-accent)",
                      letterSpacing: "0.5px",
                    }}
                  >
                    CHEF RECOMMENDED MEALS:
                  </p>
                  {msg.recommendedMeals.map((meal) => (
                    <div
                      key={meal.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: "var(--surface)",
                        padding: "8px 12px",
                        borderRadius: "var(--radius-m)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <img
                        src={meal.image}
                        alt={meal.name}
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: "var(--radius-s)",
                          objectFit: "cover",
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 800, fontSize: "0.85rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {meal.name}
                        </p>
                        <p className="small muted" style={{ fontSize: "0.75rem" }}>
                          {meal.calories} kcal · {meal.protein}g protein · ₹{meal.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddMeal(meal)}
                        className="btn btn-primary btn-sm"
                        style={{ padding: "6px 10px", fontSize: "0.75rem", gap: 4 }}
                      >
                        {addedMealId === meal.id ? (
                          <>
                            <CheckCircle2 size={13} /> Added!
                          </>
                        ) : (
                          <>
                            <Plus size={13} /> Add
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Workout / Nutritionist Pro Tip */}
              {msg.workoutTip && (
                <div
                  style={{
                    marginTop: 10,
                    padding: "6px 10px",
                    background: "rgba(112, 173, 39, 0.1)",
                    borderRadius: "var(--radius-s)",
                    borderLeft: "3px solid var(--lime-accent)",
                    fontSize: "0.78rem",
                    color: "var(--text-secondary)",
                    fontStyle: "italic",
                  }}
                >
                  💡 <strong>Coach Tip:</strong> {msg.workoutTip}
                </div>
              )}
            </div>
            <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: 4 }}>
              {msg.time}
            </span>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div
            style={{
              alignSelf: "flex-start",
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 16px",
              borderRadius: "16px 16px 16px 4px",
              background: "var(--surface-2)",
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontSize: "0.82rem",
            }}
          >
            <Bot size={15} color="var(--lime-accent)" />
            <span>Coach {coach} is crafting your advice...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Quick Prompt Chips Carousel ── */}
      <div
        style={{
          padding: "8px 16px",
          background: "var(--surface-2)",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: 8,
          overflowX: "auto",
          whiteSpace: "nowrap",
          scrollbarWidth: "none",
        }}
      >
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(p.text)}
            className="btn btn-ghost btn-sm"
            style={{
              padding: "4px 12px",
              fontSize: "0.75rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-full)",
              flexShrink: 0,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* ── Message Input Bar ── */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        style={{
          padding: "12px 16px",
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >
        <input
          className="input"
          style={{ flex: 1, padding: "10px 14px", fontSize: "0.9rem" }}
          placeholder={`Ask Coach ${coach} anything (calories, diet plans, workout fuel)...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-primary"
          style={{ padding: "10px 16px" }}
          disabled={!input.trim()}
          aria-label="Send message"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );

  // If used in embedded mode directly inside Premium.jsx
  if (embedded) {
    return renderChatWindow();
  }

  // Floating Chatbot Widget Button + Collapsible Window
  return (
    <>
      {/* Floating Trigger Button (Bottom Right) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 9990,
            background: "linear-gradient(135deg, #183827, #0d281a)",
            border: "2px solid #f59e0b",
            color: "#ffffff",
            padding: "12px 18px",
            borderRadius: "var(--radius-full)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            transition: "all var(--transition)",
            animation: "pulse-subtle 3s infinite",
          }}
          title="Open Coach Aarav AI Nutritionist & Trainer"
          aria-label="Open AI Nutritionist Chatbot"
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #fef3c7, #fde68a)",
              display: "grid",
              placeItems: "center",
              fontSize: "1rem",
              boxShadow: "0 0 10px rgba(245, 158, 11, 0.6)",
            }}
          >
            🏋️‍♂️
          </div>
          <div style={{ textAlign: "left" }}>
            <p style={{ fontWeight: 800, fontSize: "0.85rem", lineHeight: 1 }}>
              Coach Aarav AI
            </p>
            <span style={{ fontSize: "0.68rem", color: "#fef08a", fontWeight: 700 }}>
              👑 Gold VIP Coach
            </span>
          </div>
          <Sparkles size={16} color="#f59e0b" />
        </button>
      )}

      {/* Floating Chat Modal */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            width: "calc(100vw - 32px)",
            maxWidth: 420,
            zIndex: 9991,
            animation: "slide-up 300ms ease",
          }}
        >
          {isMinimized ? (
            <div
              style={{
                background: "linear-gradient(135deg, #183827, #0d281a)",
                border: "2px solid #f59e0b",
                padding: "10px 16px",
                borderRadius: "var(--radius-l)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
              }}
            >
              <div className="row" style={{ gap: 8, alignItems: "center" }}>
                <span>🏋️‍♂️</span>
                <span style={{ fontWeight: 800, fontSize: "0.88rem" }}>Coach Aarav AI</span>
              </div>
              <div className="row" style={{ gap: 6 }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 28, height: 28, color: "#ffffff", background: "rgba(255,255,255,0.1)" }}
                  onClick={() => setIsMinimized(false)}
                >
                  <Maximize2 size={13} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 28, height: 28, color: "#ffffff", background: "rgba(255,255,255,0.1)" }}
                  onClick={() => setIsOpen(false)}
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          ) : (
            renderChatWindow()
          )}
        </div>
      )}
    </>
  );
}
