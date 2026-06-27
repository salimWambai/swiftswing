import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import Modal from "../components/Modal";

const PAYSTACK_PUBLIC_KEY = "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxx"; // Replace with real key

function PaymentModal({ plan, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 10) e.phone = "Valid phone number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePaystack = () => {
    if (!validate()) return;
    setLoading(true);

    // Load Paystack inline script dynamically
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.onload = () => {
      const handler = window.PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY,
        email: form.email,
        amount: plan.price * 100, // Paystack uses kobo
        currency: "NGN",
        ref: `SWIFT-${Date.now()}-${Math.floor(Math.random() * 1000000)}`,
        metadata: {
          custom_fields: [
            { display_name: "Member Name", variable_name: "member_name", value: form.name },
            { display_name: "Phone", variable_name: "phone", value: form.phone },
            { display_name: "Plan", variable_name: "plan", value: plan.name },
          ],
        },
        callback: (response) => {
          setLoading(false);
          onSuccess({ ...form, plan: plan.name, reference: response.reference });
        },
        onClose: () => {
          setLoading(false);
        },
      });
      handler.openIframe();
    };
    script.onerror = () => {
      setLoading(false);
      alert("Could not load payment gateway. Please try again.");
    };
    document.body.appendChild(script);
  };

  const field = (key, label, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>
        {label}
      </label>
      <input
        style={{
          ...s.input,
          borderColor: errors[key] ? "#e53935" : "#ddd",
        }}
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => {
          setForm((p) => ({ ...p, [key]: e.target.value }));
          if (errors[key]) setErrors((p) => ({ ...p, [key]: null }));
        }}
      />
      {errors[key] && <span style={{ color: "#e53935", fontSize: 12, marginTop: 3, display: "block" }}>{errors[key]}</span>}
    </div>
  );

  return (
    <Modal title={`Join ${plan.name} Plan`} onClose={onClose}>
      {/* Plan summary */}
      <div style={{
        background: plan.color + "12", border: `1.5px solid ${plan.color}30`,
        borderRadius: 12, padding: "16px 20px", marginBottom: 24,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <div style={{ fontWeight: 800, color: plan.color, fontSize: 18, fontFamily: fonts.display }}>
            {plan.emoji} {plan.name}
          </div>
          <div style={{ color: "#666", fontSize: 13, marginTop: 2 }}>{plan.tagline}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: colors.deepForest }}>₦{plan.price.toLocaleString()}</div>
          <div style={{ fontSize: 12, color: "#888" }}>per {plan.period}</div>
        </div>
      </div>

      {field("name", "Full Name", "text", "e.g. Amina Usman")}
      {field("email", "Email Address", "email", "e.g. amina@email.com")}
      {field("phone", "Phone Number", "tel", "e.g. 08012345678")}

      <div style={{ background: "#f9f9f9", borderRadius: 10, padding: "12px 14px", marginBottom: 20, fontSize: 13, color: "#666", lineHeight: 1.6 }}>
        🔒 Payment is processed securely via <strong>Paystack</strong>. Your card details are never stored on our servers.
      </div>

      <button
        style={{
          ...s.btnGreen, width: "100%", fontSize: 16,
          padding: "14px 0", opacity: loading ? 0.7 : 1,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        }}
        onClick={handlePaystack}
        disabled={loading}
      >
        {loading ? "Loading payment..." : `Pay ₦${plan.price.toLocaleString()} via Paystack 🔒`}
      </button>
    </Modal>
  );
}

function SuccessModal({ data, onClose }) {
  return (
    <Modal title="Welcome to SwiftSwing! 🎾" onClose={onClose}>
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>🎉</div>
        <h3 style={{ color: colors.courtGreen, fontFamily: fonts.display, fontSize: 22, margin: "0 0 8px" }}>
          Payment Successful!
        </h3>
        <p style={{ color: "#666", lineHeight: 1.7, marginBottom: 20 }}>
          Welcome aboard, <strong>{data.name}</strong>! Your <strong>{data.plan}</strong> membership is now active.
          A confirmation email has been sent to <strong>{data.email}</strong>.
        </p>
        <div style={{
          background: "#f0f9f2", borderRadius: 10, padding: "12px 16px",
          fontSize: 13, color: "#666", marginBottom: 24, textAlign: "left",
        }}>
          <div><strong>Reference:</strong> {data.reference}</div>
          <div style={{ marginTop: 4 }}><strong>Plan:</strong> {data.plan}</div>
        </div>
        <button style={{ ...s.btnGreen, padding: "12px 32px" }} onClick={onClose}>
          Go to Club 🎾
        </button>
      </div>
    </Modal>
  );
}

export default function MembershipPage() {
  const { prices } = useApp();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [successData, setSuccessData] = useState(null);

  const handleSuccess = (data) => {
    setSelectedPlan(null);
    setSuccessData(data);
  };

  return (
    <div style={{ background: "#f0f9f2", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)",
        padding: "64px 28px", textAlign: "center",
      }}>
        <h1 style={{ color: "#fff", fontSize: "clamp(30px, 5vw, 58px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 12px" }}>
          Membership <span style={{ color: colors.neonLime }}>Plans</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, maxWidth: 520, margin: "0 auto", lineHeight: 1.7, fontFamily: fonts.body }}>
          Choose the plan that fits your game. All plans include full club access, locker rooms, and member benefits.
        </p>
      </div>

      {/* Plans */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 28 }}>
          {Object.entries(prices).map(([key, plan]) => {
            const isPopular = key === "premium";
            return (
              <div
                key={key}
                style={{
                  ...s.card,
                  border: isPopular ? `2px solid ${plan.color}` : `1px solid ${plan.color}25`,
                  position: "relative",
                  transform: isPopular ? "scale(1.04)" : "scale(1)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.14)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)"; }}
              >
                {isPopular && (
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: plan.color, color: "#fff",
                    padding: "5px 22px", borderRadius: 20, fontSize: 12, fontWeight: 800,
                    whiteSpace: "nowrap", letterSpacing: 0.5,
                  }}>
                    ⭐ Most Popular
                  </div>
                )}

                {/* Plan header */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: plan.color + "18",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, marginBottom: 18,
                }}>
                  {plan.emoji}
                </div>

                <h3 style={{ fontSize: 24, fontWeight: 900, color: plan.color, margin: "0 0 4px", fontFamily: fonts.display }}>
                  {plan.name}
                </h3>
                <p style={{ color: "#888", fontSize: 13, margin: "0 0 18px", fontFamily: fonts.body }}>{plan.tagline}</p>

                <div style={{ margin: "0 0 22px" }}>
                  <span style={{ fontSize: 40, fontWeight: 900, color: colors.charcoal, fontFamily: fonts.display }}>
                    ₦{plan.price.toLocaleString()}
                  </span>
                  <span style={{ color: "#aaa", fontSize: 14, fontFamily: fonts.body }}>/{plan.period}</span>
                </div>

                <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 20, marginBottom: 26 }}>
                  {plan.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, marginBottom: 11, fontSize: 14, color: "#444", alignItems: "flex-start", fontFamily: fonts.body }}>
                      <span style={{ color: plan.color, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>✓</span>
                      {f}
                    </div>
                  ))}
                </div>

                <button
                  style={{
                    width: "100%", padding: "13px 0",
                    background: plan.color, color: "#fff",
                    border: "none", borderRadius: 12, fontSize: 15,
                    fontWeight: 700, cursor: "pointer",
                    transition: "opacity 0.2s", fontFamily: fonts.body,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  onClick={() => setSelectedPlan(plan)}
                >
                  Join {plan.name} →
                </button>
              </div>
            );
          })}
        </div>

        {/* Free trial CTA */}
        <div style={{
          ...s.card,
          marginTop: 48, textAlign: "center",
          background: "linear-gradient(135deg, #1C3A25, #1A4A70)",
          border: "none",
        }}>
          <h3 style={{ color: "#fff", fontFamily: fonts.display, fontSize: 22, margin: "0 0 10px" }}>
            Not sure which plan? Try us first. 🎾
          </h3>
          <p style={{ color: "rgba(255,255,255,0.7)", margin: "0 0 22px", fontSize: 14, lineHeight: 1.7 }}>
            Come for a free trial day and let our coaches help you find the perfect fit. No payment required.
          </p>
          <button
            style={s.btnPrimary}
            onClick={() => window.dispatchEvent(new CustomEvent("navigate", { detail: "contact" }))}
          >
            Book Free Trial Session
          </button>
        </div>

        {/* FAQ */}
        <div style={{ marginTop: 64 }}>
          <h2 style={{ ...s.sectionTitle, textAlign: "center", marginBottom: 36 }}>Membership FAQ</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {[
              { q: "Can I cancel my membership?", a: "Yes. Give 30 days' notice to cancel. No lock-in contracts on any plan." },
              { q: "Can I upgrade my plan?", a: "Absolutely. Upgrade anytime — you'll only pay the difference pro-rated for the month." },
              { q: "What's included in Family plan?", a: "Up to 4 family members all get individual access. Kids under 10 play free with a parent." },
              { q: "Are coaching sessions included?", a: "Premium and Family plans include monthly coaching sessions. Extra sessions can be booked separately." },
            ].map((f) => (
              <div key={f.q} style={{ ...s.card, padding: "20px 22px" }}>
                <div style={{ fontWeight: 700, color: colors.deepForest, fontSize: 15, marginBottom: 8, fontFamily: fonts.body }}>{f.q}</div>
                <div style={{ color: "#666", fontSize: 14, lineHeight: 1.65 }}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment modal */}
      {selectedPlan && (
        <PaymentModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
          onSuccess={handleSuccess}
        />
      )}

      {/* Success modal */}
      {successData && (
        <SuccessModal
          data={successData}
          onClose={() => setSuccessData(null)}
        />
      )}
    </div>
  );
}
