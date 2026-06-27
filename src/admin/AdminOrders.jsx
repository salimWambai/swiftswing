import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import Modal from "../components/Modal";

const STATUS_CONFIG = {
  pending:    { label: "Pending",    color: "#E67E22", bg: "#fef3e8" },
  processing: { label: "Processing", color: "#1A6FA8", bg: "#e8f3fd" },
  delivered:  { label: "Delivered",  color: "#2D7A3A", bg: "#e8f5e9" },
  cancelled:  { label: "Cancelled",  color: "#e53935", bg: "#ffeaea" },
};

function OrderDetailModal({ order, onClose, onStatusChange }) {
  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  return (
    <Modal title={`Order ${order.id}`} onClose={onClose} maxWidth={560}>
      {/* Customer info */}
      <div style={{ background: "#f8fdf9", borderRadius: 10, padding: "16px 18px", marginBottom: 20, border: "1px solid #e8f5e9" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Customer</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Name",    val: order.customer.name },
            { label: "Email",   val: order.customer.email },
            { label: "Phone",   val: order.customer.phone },
            { label: "Address", val: order.customer.address || "Not provided" },
          ].map((f) => (
            <div key={f.label}>
              <div style={{ fontSize: 11, color: "#aaa", fontWeight: 600 }}>{f.label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: colors.deepForest, marginTop: 2 }}>{f.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Items */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Items Ordered</div>
        {order.items.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "10px 0", borderBottom: "1px solid #f5f5f5",
          }}>
            <span style={{ fontSize: 24, flexShrink: 0 }}>{item.image}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: colors.deepForest }}>{item.name}</div>
              <div style={{ color: "#888", fontSize: 12 }}>
                Size: <strong style={{ color: colors.courtGreen }}>{item.size}</strong>
                &nbsp;·&nbsp;Qty: {item.qty}
              </div>
            </div>
            <span style={{ fontWeight: 800, color: colors.courtGreen, fontFamily: fonts.display }}>
              ₦{(item.price * item.qty).toLocaleString()}
            </span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontWeight: 900, fontSize: 16 }}>
          <span>Order Total</span>
          <span style={{ color: colors.courtGreen, fontFamily: fonts.display }}>₦{order.total.toLocaleString()}</span>
        </div>
      </div>

      {/* Status update */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Update Status</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => { onStatusChange(order.id, key); onClose(); }}
              style={{
                padding: "8px 16px", borderRadius: 20, cursor: "pointer",
                fontWeight: 700, fontSize: 13, fontFamily: fonts.body,
                border: order.status === key ? `2px solid ${cfg.color}` : "2px solid #eee",
                background: order.status === key ? cfg.bg : "#fff",
                color: order.status === key ? cfg.color : "#888",
                transition: "all 0.15s",
              }}
            >
              {cfg.label}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useApp();
  const [filter, setFilter]     = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const totalRevenue = orders.reduce((s, o) => s + (o.status !== "cancelled" ? o.total : 0), 0);
  const counts = Object.fromEntries(
    Object.keys(STATUS_CONFIG).map((k) => [k, orders.filter((o) => o.status === k).length])
  );

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginBottom: 28 }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "2px solid #f0f9f218", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>📦</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: colors.courtGreen, fontFamily: fonts.display }}>{orders.length}</div>
          <div style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Total Orders</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "2px solid #fef3e822", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>⏳</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#E67E22", fontFamily: fonts.display }}>{counts.pending || 0}</div>
          <div style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Pending</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "2px solid #e8f3fd22", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>🚚</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: colors.skyBlue, fontFamily: fonts.display }}>{counts.processing || 0}</div>
          <div style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Processing</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "2px solid #e8f5e922", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>✅</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: colors.courtGreen, fontFamily: fonts.display }}>{counts.delivered || 0}</div>
          <div style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Delivered</div>
        </div>
        <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", border: "2px solid #f0f9f218", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: 22, marginBottom: 6 }}>💰</div>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#E67E22", fontFamily: fonts.display }}>₦{totalRevenue.toLocaleString()}</div>
          <div style={{ fontSize: 12, color: "#888", fontWeight: 600 }}>Total Revenue</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[["all", "All Orders"], ...Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.label])].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            style={{
              padding: "7px 16px", borderRadius: 20,
              border: filter === key ? "none" : "1.5px solid #ddd",
              background: filter === key ? colors.courtGreen : "#fff",
              color: filter === key ? "#fff" : "#666",
              fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: fonts.body,
            }}
          >
            {label}
            {key !== "all" && <span style={{ marginLeft: 6, opacity: 0.75 }}>({counts[key] || 0})</span>}
          </button>
        ))}
      </div>

      {/* Orders list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
          <p>No orders in this category yet.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((order) => {
            const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            return (
              <div
                key={order.id}
                style={{
                  background: "#fff", borderRadius: 12, padding: "16px 20px",
                  border: "1px solid #f0f0f0",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                  display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
                  cursor: "pointer", transition: "box-shadow 0.2s",
                }}
                onClick={() => setSelected(order)}
                onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)")}
              >
                {/* Order ID + date */}
                <div style={{ minWidth: 110 }}>
                  <div style={{ fontWeight: 800, color: colors.deepForest, fontSize: 14 }}>{order.id}</div>
                  <div style={{ color: "#aaa", fontSize: 12, marginTop: 2 }}>{order.date}</div>
                </div>

                {/* Customer */}
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: colors.deepForest }}>{order.customer.name}</div>
                  <div style={{ color: "#888", fontSize: 12, marginTop: 1 }}>{order.customer.email} · {order.customer.phone}</div>
                </div>

                {/* Items preview */}
                <div style={{ flex: 1, minWidth: 140 }}>
                  <div style={{ fontSize: 13, color: "#555" }}>
                    {order.items.map((i) => `${i.image} ${i.name} (${i.size})`).join(", ").slice(0, 50)}
                    {order.items.length > 1 ? ` +${order.items.length - 1} more` : ""}
                  </div>
                  <div style={{ color: "#aaa", fontSize: 12, marginTop: 2 }}>{order.items.reduce((s, i) => s + i.qty, 0)} item(s)</div>
                </div>

                {/* Total */}
                <div style={{ fontWeight: 900, fontSize: 16, color: colors.courtGreen, fontFamily: fonts.display, minWidth: 90, textAlign: "right" }}>
                  ₦{order.total.toLocaleString()}
                </div>

                {/* Status badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    background: cfg.bg, color: cfg.color,
                    padding: "5px 12px", borderRadius: 20,
                    fontSize: 12, fontWeight: 700,
                  }}>
                    {cfg.label}
                  </span>
                  <span style={{ color: "#ccc", fontSize: 14 }}>›</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Order detail modal */}
      {selected && (
        <OrderDetailModal
          order={selected}
          onClose={() => setSelected(null)}
          onStatusChange={(id, status) => { updateOrderStatus(id, status); setSelected(null); }}
        />
      )}
    </div>
  );
}
