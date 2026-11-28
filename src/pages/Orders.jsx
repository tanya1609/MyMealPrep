import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import ProtectedRoute from "../components/ProtectedRoute";
import { useApp } from "../context/AppContext";
import { formatDate, rupees } from "../utils/helpers";

export default function Orders() {
  const { orders, addToCart } = useApp();

  return (
    <ProtectedRoute>
      <main className="container page">
        {/* Banner */}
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
              <Package size={13} /> ORDER TRACKING & HISTORY
            </span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.7rem)", fontWeight: 800 }}>
              Your Orders
            </h1>
            <p style={{ color: "#a7f3d0", marginTop: 8, fontSize: "1.05rem" }}>
              {orders.length > 0
                ? `You have placed ${orders.length} orders with MyMealPrep.`
                : "Track current deliveries and view your past delicious meals."}
            </p>
          </div>

          <Link to="/explore" className="btn btn-primary btn-sm">
            <ShoppingBag size={15} /> Order New Meals
          </Link>
        </section>

        {/* Orders List or Empty State */}
        {orders.length === 0 ? (
          <div
            className="empty-state"
            style={{
              padding: "56px 24px",
              background: "var(--surface)",
              borderRadius: "var(--radius-xl)",
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: "var(--lime-light)",
                color: "var(--lime-accent)",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 18px",
              }}
            >
              <ShoppingBag size={32} />
            </div>
            <h3 style={{ fontSize: "1.35rem" }}>No orders placed yet</h3>
            <p className="muted small" style={{ marginTop: 8, maxWidth: 420, marginInline: "auto" }}>
              Ready to fuel your day? Order fresh salads, protein bowls, or healthy cravings now.
            </p>
            <Link to="/explore" className="btn btn-primary" style={{ marginTop: 22 }}>
              Explore Menu <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="stack" style={{ gap: 20 }}>
            {orders.map((order) => (
              <div
                key={order.id}
                className="card"
                style={{
                  padding: 28,
                  borderRadius: "var(--radius-l)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                {/* Header Row */}
                <div className="row between" style={{ alignItems: "center" }}>
                  <div>
                    <span style={{ fontWeight: 800, fontSize: "1.15rem" }}>
                      Order #{order.id}
                    </span>
                    <p className="muted small" style={{ marginTop: 2 }}>
                      Placed on {formatDate(order.date)} · Payment: {order.payment || "UPI"}
                    </p>
                  </div>

                  <div className="row" style={{ gap: 12 }}>
                    <span
                      className="badge"
                      style={{
                        background: "var(--lime-light)",
                        color: "var(--lime-accent)",
                        borderColor: "var(--lime-accent)",
                        padding: "6px 14px",
                        fontWeight: 800,
                        fontSize: "0.8rem",
                      }}
                    >
                      <CheckCircle2 size={14} /> {order.status}
                    </span>

                    <span className="price" style={{ fontSize: "1.3rem" }}>
                      {rupees(order.total)}
                    </span>
                  </div>
                </div>

                <div className="divider" style={{ margin: "2px 0" }} />

                {/* Items Row */}
                <div className="row" style={{ gap: 14, flexWrap: "wrap" }}>
                  {order.items?.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 14px",
                        borderRadius: "var(--radius-m)",
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "var(--radius-xs)",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <div>
                        <p style={{ fontWeight: 700, fontSize: "0.88rem" }}>{item.name}</p>
                        <p className="small muted">
                          Qty: {item.qty} · {rupees(item.price * item.qty)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Delivery Address Details */}
                {order.address && (
                  <p className="small muted" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <MapPin size={14} color="var(--lime-accent)" />
                    Delivery to: {order.address.house}, {order.address.street}, {order.address.city} - {order.address.pincode}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </ProtectedRoute>
  );
}
