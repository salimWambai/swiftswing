import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";

export default function CartDrawer({ open, onClose }) {
  const { cart, cartTotal, removeFromCart, clearCart, placeOrder } = useApp();
  const [step, setStep]     = useState("cart");   // "cart" | "checkout" | "done"
  const [order, setOrder]   = useState(null);
  const [form, setForm]     = useState({ name: "", email: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});

  if (!open) return null;

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    const placed = placeOrder(form);
    setOrder(placed);
    setStep("done");
  };

  const handleClose = () => {
    setStep("cart");
    setForm({ name: "", email: "", phone: "", address: "" });
    setErrors({});
    setOrder(null);
    onClose();
  };

  const inputStyle = (err) => ({
    ...s.input,
    borderColor: err ? "#e53935" : "#d0d0d0",
    marginBottom: 4,
  });

  const Field = ({ id, label, type = "text", placeholder }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 12, fontWeight: 700, color: "#444", display: "block", marginBottom: 4 }}>{label}</label>
      <input
        style={inputStyle(errors[id])}
        type={type}
        placeholder={placeholder}
        value={form[id]}
        onChange={(e) => { setForm((p) => ({ ...p, [id]: e.target.value })); if (errors[id]) setErrors((p) => ({ ...p, [id]: null })); }}
      />
      {errors[id] && <span style={{ color: "#e53935", fontSize: 11 }}>{errors[id]}</span>}
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 500 }}>
      {/* Backdrop */}
      <div onClick={handleClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(2px)" }} />

      {/* Drawer */}
      <div style={{
        position: "absolute", top: 0, right: 0, bottom: 0,
        width: "100%", maxWidth: 430,
        background: "#fff", overflowY: "auto",
        padding: "28px 24px",
        boxShadow: "-8px 0 32px rgba(0,0,0,0.2)",
        animation: "slideIn 0.25s ease",
        display: "flex", flexDirection: "column",
      }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <h3 style={{ margin: 0, fontFamily: fonts.display, fontSize: 21, color: colors.deepForest }}>
            {step === "cart"     ? "Your Cart 🛒"
           : step === "checkout" ? "Checkout 📦"
           :                       "Order Confirmed! 🎉"}
          </h3>
          <button onClick={handleClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#999", padding: 4 }}>✕</button>
        </div>

        {/* ── STEP: CART ── */}
        {step === "cart" && (
          <>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", flex: 1 }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🎾</div>
                <p style={{ color: "#aaa", fontSize: 15, marginBottom: 24 }}>Your cart is empty</p>
                <button style={s.btnGreen} onClick={handleClose}>Browse the Shop</button>
              </div>
            ) : (
              <>
                <div style={{ flex: 1 }}>
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.size}`} style={{
                      display: "flex", gap: 13, alignItems: "center",
                      padding: "13px 0", borderBottom: "1px solid #f0f0f0",
                    }}>
                      <div style={{
                        width: 50, height: 50, borderRadius: 10, flexShrink: 0,
                        background: "linear-gradient(135deg, #e8f5e9, #e3f2fd)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                      }}>
                        {item.image}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 13, color: colors.deepForest, lineHeight: 1.3 }}>{item.name}</div>
                        <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>
                          Size: <strong style={{ color: colors.courtGreen }}>{item.size}</strong>
                          &nbsp;·&nbsp;₦{item.price.toLocaleString()} × {item.qty}
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                        <span style={{ fontWeight: 800, fontSize: 13, color: colors.courtGreen }}>
                          ₦{(item.price * item.qty).toLocaleString()}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          style={{ background: "#ffeaea", border: "none", borderRadius: 6, width: 26, height: 26, cursor: "pointer", fontSize: 12, color: "#e53935", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >✕</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: "2px solid #e8f5e9", paddingTop: 20, marginTop: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>Total</span>
                    <span style={{ fontSize: 24, fontWeight: 900, color: colors.courtGreen, fontFamily: fonts.display }}>
                      ₦{cartTotal.toLocaleString()}
                    </span>
                  </div>
                  <button style={{ ...s.btnGreen, width: "100%", fontSize: 15, padding: "13px 0" }} onClick={() => setStep("checkout")}>
                    Proceed to Checkout →
                  </button>
                  <button onClick={clearCart} style={{
                    width: "100%", marginTop: 10, background: "none",
                    border: "1px solid #eee", borderRadius: 8,
                    padding: "10px 0", color: "#bbb", fontSize: 13,
                    cursor: "pointer", fontFamily: fonts.body,
                  }}>
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* ── STEP: CHECKOUT ── */}
        {step === "checkout" && (
          <>
            {/* Order summary */}
            <div style={{ background: "#f8fdf9", borderRadius: 10, padding: "14px 16px", marginBottom: 20, border: "1px solid #e8f5e9" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Order Summary</div>
              {cart.map((item) => (
                <div key={`${item.id}-${item.size}`} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, color: "#555" }}>
                  <span>{item.name} <span style={{ color: colors.courtGreen, fontWeight: 700 }}>({item.size})</span> × {item.qty}</span>
                  <span style={{ fontWeight: 700 }}>₦{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #ddd", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 800 }}>
                <span>Total</span>
                <span style={{ color: colors.courtGreen }}>₦{cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: colors.deepForest, marginBottom: 14, fontFamily: fonts.display }}>
              Your Details
            </div>
            <Field id="name"    label="Full Name *"      placeholder="e.g. Amina Usman" />
            <Field id="email"   label="Email Address *"  type="email" placeholder="you@email.com" />
            <Field id="phone"   label="Phone Number *"   type="tel" placeholder="08012345678" />
            <Field id="address" label="Delivery Address" placeholder="Street, area, city (optional)" />

            <div style={{ marginTop: 8 }}>
              <button style={{ ...s.btnGreen, width: "100%", fontSize: 15, padding: "13px 0" }} onClick={handlePlaceOrder}>
                Place Order 🎾
              </button>
              <button onClick={() => setStep("cart")} style={{
                width: "100%", marginTop: 10, background: "none",
                border: "1px solid #ddd", borderRadius: 8,
                padding: "10px 0", color: "#888", fontSize: 13,
                cursor: "pointer", fontFamily: fonts.body,
              }}>
                ← Back to Cart
              </button>
            </div>
          </>
        )}

        {/* ── STEP: CONFIRMATION ── */}
        {step === "done" && order && (
          <div style={{ textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 0" }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🎉</div>
            <h3 style={{ color: colors.courtGreen, fontFamily: fonts.display, fontSize: 22, margin: "0 0 10px" }}>
              Order Placed!
            </h3>
            <p style={{ color: "#555", lineHeight: 1.7, fontSize: 14, marginBottom: 20 }}>
              Thanks <strong>{order.customer.name}</strong>! Your order <strong>{order.id}</strong> is confirmed.
              We'll reach you at <strong>{order.customer.phone}</strong> to arrange delivery.
            </p>
            <div style={{ background: "#f0f9f2", borderRadius: 10, padding: "14px 18px", width: "100%", marginBottom: 24, textAlign: "left" }}>
              {order.items.map((item) => (
                <div key={`${item.id}-${item.size}`} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, color: "#555" }}>
                  <span>{item.image} {item.name} <span style={{ color: colors.courtGreen }}>({item.size})</span> ×{item.qty}</span>
                  <span style={{ fontWeight: 700 }}>₦{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #ddd", paddingTop: 8, marginTop: 8, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 14 }}>
                <span>Total Paid</span>
                <span style={{ color: colors.courtGreen }}>₦{order.total.toLocaleString()}</span>
              </div>
            </div>
            <button style={s.btnGreen} onClick={handleClose}>Continue Shopping</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
