import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import Modal from "../components/Modal";

const EMOJI_OPTIONS = ["👕", "🧢", "🍶", "🧥", "🎽", "🎒", "🎾", "👟", "🧤", "🏆", "🏓", "👔", "🧦", "🥎", "🎁"];
const CATEGORIES = ["Apparel", "Accessories", "Equipment", "Collectibles"];

function MerchModal({ item, onSave, onClose }) {
  const isNew = !item?.id;
  const [form, setForm] = useState(
    item || { name: "", price: "", image: "🎾", category: "Apparel", description: "", stock: "" }
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Product name is required";
    if (!form.price || Number(form.price) <= 0) e.price = "Enter a valid price";
    if (!form.stock || Number(form.stock) < 0) e.stock = "Enter valid stock count";
    if (!form.description.trim()) e.description = "Description is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <Modal title={isNew ? "Upload New Merch Item" : `Edit — ${item.name}`} onClose={onClose} maxWidth={540}>
      {/* Emoji picker */}
      <div style={{ marginBottom: 18 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 8 }}>
          Product Icon
        </label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {EMOJI_OPTIONS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => setForm((p) => ({ ...p, image: emoji }))}
              style={{
                fontSize: 22, padding: "7px 10px", borderRadius: 8,
                border: form.image === emoji ? `2px solid ${colors.courtGreen}` : "2px solid transparent",
                background: form.image === emoji ? "#e8f5e9" : "#f5f5f5",
                cursor: "pointer", transition: "all 0.15s",
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
        <div style={{ marginTop: 10, fontSize: 24, background: "#f0f9f2", borderRadius: 10, padding: "14px 0", textAlign: "center" }}>
          {form.image} Preview
        </div>
      </div>

      {/* Name */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Product Name</label>
        <input
          style={{ ...s.input, borderColor: errors.name ? "#e53935" : "#ddd" }}
          placeholder="e.g. SwiftSwing Classic Tee"
          value={form.name}
          onChange={(e) => { setForm((p) => ({ ...p, name: e.target.value })); if (errors.name) setErrors((p) => ({ ...p, name: null })); }}
        />
        {errors.name && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.name}</span>}
      </div>

      {/* Description */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Description</label>
        <textarea
          style={{ ...s.textarea, minHeight: 75, borderColor: errors.description ? "#e53935" : "#ddd" }}
          placeholder="Describe the product..."
          value={form.description}
          onChange={(e) => { setForm((p) => ({ ...p, description: e.target.value })); if (errors.description) setErrors((p) => ({ ...p, description: null })); }}
        />
        {errors.description && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.description}</span>}
      </div>

      {/* Price / Stock / Category */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Price (₦)</label>
          <input
            style={{ ...s.input, borderColor: errors.price ? "#e53935" : "#ddd" }}
            type="number" min="0" placeholder="0"
            value={form.price}
            onChange={(e) => { setForm((p) => ({ ...p, price: Number(e.target.value) })); if (errors.price) setErrors((p) => ({ ...p, price: null })); }}
          />
          {errors.price && <span style={{ color: "#e53935", fontSize: 11, display: "block", marginTop: 2 }}>{errors.price}</span>}
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Stock Qty</label>
          <input
            style={{ ...s.input, borderColor: errors.stock ? "#e53935" : "#ddd" }}
            type="number" min="0" placeholder="0"
            value={form.stock}
            onChange={(e) => { setForm((p) => ({ ...p, stock: Number(e.target.value) })); if (errors.stock) setErrors((p) => ({ ...p, stock: null })); }}
          />
          {errors.stock && <span style={{ color: "#e53935", fontSize: 11, display: "block", marginTop: 2 }}>{errors.stock}</span>}
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Category</label>
          <select style={s.input} value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button style={{ ...s.btnGreen, flex: 1, padding: "12px 0" }} onClick={() => { if (validate()) onSave(form); }}>
          {isNew ? "Upload to Shop" : "Save Changes"}
        </button>
        <button style={{ ...s.btnSmallOutline, padding: "12px 20px" }} onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

export default function AdminMerch() {
  const { merch, saveMerchItem, deleteMerchItem } = useApp();
  const [editTarget, setEditTarget] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [filterCat, setFilterCat] = useState("All");

  const visible = filterCat === "All" ? merch : merch.filter((m) => m.category === filterCat);
  const totalStock = merch.reduce((s, m) => s + m.stock, 0);
  const lowStock = merch.filter((m) => m.stock > 0 && m.stock <= 10).length;
  const outOfStock = merch.filter((m) => m.stock === 0).length;

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Items", val: merch.length, icon: "📦", color: colors.courtGreen },
          { label: "Total Stock", val: totalStock, icon: "🗃️", color: colors.skyBlue },
          { label: "Low Stock", val: lowStock, icon: "⚠️", color: "#E67E22" },
          { label: "Out of Stock", val: outOfStock, icon: "❌", color: "#e53935" },
        ].map((stat) => (
          <div key={stat.label} style={{
            background: "#fff", borderRadius: 12, padding: "18px 20px",
            border: `2px solid ${stat.color}18`,
            boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{stat.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: stat.color, fontFamily: fonts.display }}>{stat.val}</div>
            <div style={{ fontSize: 12, color: "#888", fontWeight: 600, marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 8, flex: 1, flexWrap: "wrap" }}>
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              style={{
                padding: "7px 16px", borderRadius: 20,
                border: filterCat === cat ? "none" : `1.5px solid ${colors.courtGreen}`,
                background: filterCat === cat ? colors.courtGreen : "transparent",
                color: filterCat === cat ? "#fff" : colors.courtGreen,
                fontWeight: 700, fontSize: 13, cursor: "pointer",
                fontFamily: fonts.body,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          style={{ ...s.btnGreen, whiteSpace: "nowrap" }}
          onClick={() => setShowAdd(true)}
        >
          + Upload Merch
        </button>
      </div>

      {/* Merch list */}
      {visible.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
          <p style={{ marginBottom: 16 }}>No items in this category yet.</p>
          <button style={s.btnGreen} onClick={() => setShowAdd(true)}>Upload First Item</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {visible.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff", borderRadius: 12,
                border: item.stock === 0 ? "1px solid #ffeaea" : "1px solid #f0f0f0",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                display: "flex", alignItems: "center",
                gap: 16, padding: "14px 20px", flexWrap: "wrap",
              }}
            >
              {/* Icon */}
              <div style={{
                width: 52, height: 52, borderRadius: 10, flexShrink: 0,
                background: "linear-gradient(135deg, #e8f5e9, #e3f2fd)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26,
              }}>
                {item.image}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 700, color: colors.deepForest, fontSize: 15 }}>{item.name}</div>
                <div style={{ color: "#888", fontSize: 12, marginTop: 2, lineHeight: 1.5 }}>{item.description}</div>
              </div>

              {/* Meta */}
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <span style={s.tag}>{item.category}</span>
                <span style={{ fontWeight: 800, color: colors.courtGreen, fontSize: 16, fontFamily: fonts.display }}>
                  ₦{item.price.toLocaleString()}
                </span>
                <span style={{
                  fontSize: 12, fontWeight: 700,
                  color: item.stock === 0 ? "#e53935" : item.stock <= 10 ? "#E67E22" : "#888",
                }}>
                  {item.stock === 0 ? "OUT OF STOCK" : `${item.stock} in stock`}
                </span>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 8 }}>
                <button style={s.btnSmallOutline} onClick={() => setEditTarget(item)}>Edit</button>
                <button style={s.btnDanger} onClick={() => setConfirmDelete(item)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit modal */}
      {editTarget && (
        <MerchModal
          item={editTarget}
          onSave={(data) => { saveMerchItem(data); setEditTarget(null); }}
          onClose={() => setEditTarget(null)}
        />
      )}

      {/* Add modal */}
      {showAdd && (
        <MerchModal
          item={null}
          onSave={(data) => { saveMerchItem(data); setShowAdd(false); }}
          onClose={() => setShowAdd(false)}
        />
      )}

      {/* Confirm delete */}
      {confirmDelete && (
        <Modal title="Remove Item?" onClose={() => setConfirmDelete(null)} maxWidth={400}>
          <p style={{ color: "#555", lineHeight: 1.6, marginBottom: 24 }}>
            Remove <strong>{confirmDelete.name}</strong> from the shop? It will no longer appear on the Merch page.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              style={{ ...s.btnDanger, flex: 1, padding: "12px 0" }}
              onClick={() => { deleteMerchItem(confirmDelete.id); setConfirmDelete(null); }}
            >
              Yes, Remove
            </button>
            <button style={{ ...s.btnSmallOutline, padding: "12px 20px" }} onClick={() => setConfirmDelete(null)}>
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
