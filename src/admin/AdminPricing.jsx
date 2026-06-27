import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import Modal from "../components/Modal";

function PricingModal({ planKey, plan, onSave, onClose }) {
  const [form, setForm] = useState({ ...plan, features: [...plan.features] });
  const [newFeature, setNewFeature] = useState("");

  const addFeature = () => {
    if (newFeature.trim()) {
      setForm((p) => ({ ...p, features: [...p.features, newFeature.trim()] }));
      setNewFeature("");
    }
  };

  const removeFeature = (i) =>
    setForm((p) => ({ ...p, features: p.features.filter((_, j) => j !== i) }));

  const updateFeature = (i, val) =>
    setForm((p) => ({ ...p, features: p.features.map((f, j) => j === i ? val : f) }));

  return (
    <Modal title={`Edit — ${plan.name} Plan`} onClose={onClose} maxWidth={540}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Plan Name</label>
          <input
            style={s.input}
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Monthly Price (₦)</label>
          <input
            style={s.input}
            type="number"
            min="0"
            value={form.price}
            onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))}
          />
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Tagline</label>
        <input
          style={s.input}
          value={form.tagline}
          onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
          placeholder="Short description shown below plan name"
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 10 }}>
          Features ({form.features.length})
        </label>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 }}>
          {form.features.map((f, i) => (
            <div key={i} style={{ display: "flex", gap: 8 }}>
              <input
                style={{ ...s.input, flex: 1 }}
                value={f}
                onChange={(e) => updateFeature(i, e.target.value)}
              />
              <button
                onClick={() => removeFeature(i)}
                style={{
                  background: "#ffeaea", border: "none", borderRadius: 8,
                  width: 34, cursor: "pointer", color: "#e53935", fontSize: 16,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            style={s.input}
            placeholder="Add a new feature..."
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addFeature()}
          />
          <button style={{ ...s.btnBlue, whiteSpace: "nowrap" }} onClick={addFeature}>Add</button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button style={{ ...s.btnGreen, flex: 1, padding: "12px 0" }} onClick={() => onSave(planKey, form)}>
          Save Plan
        </button>
        <button style={{ ...s.btnSmallOutline, padding: "12px 20px" }} onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

export default function AdminPricing() {
  const { prices, savePrice, members } = useApp();
  const [editTarget, setEditTarget] = useState(null);

  const planMemberCount = (key) => members.filter((m) => m.plan === key && m.status === "active").length;
  const planRevenue = (key) => planMemberCount(key) * (prices[key]?.price || 0);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h3 style={{ margin: 0, color: colors.deepForest, fontFamily: fonts.display, fontSize: 20 }}>Membership Plans</h3>
          <p style={{ margin: "4px 0 0", color: "#888", fontSize: 13 }}>
            Changes here reflect live on the public Membership page.
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        {Object.entries(prices).map(([key, plan]) => (
          <div
            key={key}
            style={{
              background: "#fff", borderRadius: 16,
              border: `2px solid ${plan.color}28`,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              overflow: "hidden",
            }}
          >
            {/* Plan header */}
            <div style={{
              background: `linear-gradient(135deg, ${plan.color}18, ${plan.color}08)`,
              padding: "22px 24px",
              borderBottom: `1px solid ${plan.color}20`,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{plan.emoji}</div>
                  <h4 style={{ margin: "0 0 2px", color: plan.color, fontSize: 22, fontFamily: fonts.display }}>{plan.name}</h4>
                  <p style={{ margin: 0, color: "#888", fontSize: 13 }}>{plan.tagline}</p>
                </div>
                <button
                  style={{
                    background: plan.color, color: "#fff",
                    border: "none", borderRadius: 10, padding: "8px 16px",
                    fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: fonts.body,
                  }}
                  onClick={() => setEditTarget({ key, plan })}
                >
                  Edit Plan
                </button>
              </div>

              <div style={{ marginTop: 16, fontSize: 32, fontWeight: 900, color: colors.charcoal, fontFamily: fonts.display }}>
                ₦{plan.price.toLocaleString()}
                <span style={{ fontSize: 14, color: "#aaa", fontWeight: 400, fontFamily: fonts.body }}>/month</span>
              </div>
            </div>

            {/* Stats */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              borderBottom: `1px solid ${plan.color}20`,
            }}>
              {[
                { label: "Active Members", val: planMemberCount(key) },
                { label: "Monthly Revenue", val: `₦${planRevenue(key).toLocaleString()}` },
              ].map((stat) => (
                <div key={stat.label} style={{ padding: "14px 20px", borderRight: `1px solid ${plan.color}20` }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: plan.color, fontFamily: fonts.display }}>{stat.val}</div>
                  <div style={{ fontSize: 11, color: "#aaa", fontWeight: 600, marginTop: 2 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Features list */}
            <div style={{ padding: "18px 24px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#aaa", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>
                Included Features
              </div>
              {plan.features.map((f, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, marginBottom: 8,
                  fontSize: 13, color: "#555", alignItems: "flex-start",
                }}>
                  <span style={{ color: plan.color, fontWeight: 900, flexShrink: 0 }}>✓</span>
                  {f}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Revenue summary */}
      <div style={{
        marginTop: 32,
        background: "linear-gradient(135deg, #1C3A25, #1A4A70)",
        borderRadius: 16, padding: "24px 28px",
        display: "flex", gap: 32, flexWrap: "wrap", alignItems: "center",
      }}>
        <div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
            Total Estimated Monthly Revenue
          </div>
          <div style={{ color: colors.neonLime, fontSize: 36, fontWeight: 900, fontFamily: fonts.display, marginTop: 4 }}>
            ₦{Object.keys(prices).reduce((sum, key) => sum + planRevenue(key), 0).toLocaleString()}
          </div>
        </div>
        {Object.entries(prices).map(([key, plan]) => (
          <div key={key}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{plan.name}</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginTop: 2 }}>
              ₦{planRevenue(key).toLocaleString()} <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>({planMemberCount(key)} members)</span>
            </div>
          </div>
        ))}
      </div>

      {/* Edit modal */}
      {editTarget && (
        <PricingModal
          planKey={editTarget.key}
          plan={editTarget.plan}
          onSave={(key, updated) => { savePrice(key, updated); setEditTarget(null); }}
          onClose={() => setEditTarget(null)}
        />
      )}
    </div>
  );
}
