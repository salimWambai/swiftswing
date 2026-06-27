import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";

// Which items have clothing sizes vs a single size
const APPAREL_SIZES   = ["XS", "S", "M", "L", "XL", "XXL"];
const ONE_SIZE_CATS   = ["Equipment", "Accessories"];

export default function MerchPage() {
  const { merch, addToCart } = useApp();
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(merch.map((m) => m.category)))];
  const visible = activeFilter === "All" ? merch : merch.filter((m) => m.category === activeFilter);

  return (
    <div style={{ background: "#f0f9f2", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)",
        padding: "64px 28px", textAlign: "center",
      }}>
        <h1 style={{ color: "#fff", fontSize: "clamp(30px, 5vw, 58px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 12px" }}>
          SwiftSwing <span style={{ color: colors.neonLime }}>Shop</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, maxWidth: 500, margin: "0 auto", lineHeight: 1.7, fontFamily: fonts.body }}>
          Official club gear — rep SwiftSwing on and off the court.
        </p>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 28px" }}>
        {/* Category filter */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 48, flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: "9px 22px", borderRadius: 30,
                border: activeFilter === cat ? "none" : `1.5px solid ${colors.courtGreen}`,
                background: activeFilter === cat ? colors.courtGreen : "transparent",
                color: activeFilter === cat ? "#fff" : colors.courtGreen,
                fontWeight: 700, fontSize: 14, cursor: "pointer",
                transition: "all 0.2s", fontFamily: fonts.body,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        {visible.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
            <p>No items in this category yet. Check back soon!</p>
          </div>
        ) : (
          <div style={s.grid4}>
            {visible.map((item) => (
              <ProductCard key={item.id} item={item} onAddToCart={addToCart} />
            ))}
          </div>
        )}

        {/* Info strip */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16, marginTop: 64,
        }}>
          {[
            { icon: "🚚", title: "Kaduna Delivery",   desc: "Same-day delivery within Kaduna metropolis" },
            { icon: "📦", title: "Nationwide Shipping", desc: "3–5 business days to all states" },
            { icon: "↩️", title: "Easy Returns",       desc: "7-day return policy on all items" },
            { icon: "✅", title: "Genuine Gear",       desc: "Officially licensed SwiftSwing merchandise" },
          ].map((info) => (
            <div key={info.title} style={{ ...s.card, textAlign: "center", padding: "22px 16px" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{info.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: colors.deepForest, marginBottom: 4 }}>{info.title}</div>
              <div style={{ color: "#888", fontSize: 12, lineHeight: 1.5 }}>{info.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ item, onAddToCart }) {
  const isApparel  = !ONE_SIZE_CATS.includes(item.category);
  const sizes      = isApparel ? APPAREL_SIZES : ["One Size"];
  const [size, setSize] = useState(isApparel ? "" : "One Size");
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const handleAdd = () => {
    if (item.stock === 0) return;
    if (isApparel && !size) { setSizeError(true); return; }
    setSizeError(false);
    onAddToCart({ ...item, size: size || "One Size" });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      style={{
        ...s.card,
        display: "flex", flexDirection: "column",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.12)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Image */}
      <div style={{
        background: "linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 100%)",
        borderRadius: 10, padding: "28px 0",
        textAlign: "center", fontSize: 56, marginBottom: 16,
        position: "relative", overflow: "hidden",
      }}>
        {item.image}
        {item.stock === 0 && (
          <div style={{
            position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 13, letterSpacing: 1 }}>OUT OF STOCK</span>
          </div>
        )}
        {item.stock > 0 && item.stock <= 10 && (
          <div style={{
            position: "absolute", top: 8, right: 8,
            background: "#e53935", color: "#fff",
            borderRadius: 8, padding: "3px 8px", fontSize: 11, fontWeight: 700,
          }}>
            Only {item.stock} left!
          </div>
        )}
      </div>

      <span style={s.tag}>{item.category}</span>

      <h3 style={{ fontSize: 15, fontWeight: 700, color: colors.deepForest, margin: "10px 0 5px", fontFamily: fonts.body, lineHeight: 1.35 }}>
        {item.name}
      </h3>
      <p style={{ color: "#888", fontSize: 13, margin: "0 0 14px", lineHeight: 1.55, flex: 1 }}>
        {item.description}
      </p>

      {/* ── SIZE SELECTOR ── */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#555", marginBottom: 7, textTransform: "uppercase", letterSpacing: 0.8 }}>
          {isApparel ? "Select Size" : "Size"}
          {isApparel && !size && sizeError && (
            <span style={{ color: "#e53935", fontWeight: 600, marginLeft: 6 }}>← required</span>
          )}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {sizes.map((sz) => (
            <button
              key={sz}
              onClick={() => { setSize(sz); setSizeError(false); }}
              style={{
                padding: "5px 11px",
                borderRadius: 7,
                border: size === sz
                  ? `2px solid ${colors.courtGreen}`
                  : sizeError
                  ? "2px solid #e53935"
                  : "1.5px solid #ddd",
                background: size === sz ? colors.courtGreen : "#fff",
                color: size === sz ? "#fff" : "#444",
                fontSize: 12, fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.15s",
                fontFamily: fonts.body,
              }}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 22, fontWeight: 900, color: colors.deepForest, fontFamily: fonts.display }}>
          ₦{item.price.toLocaleString()}
        </span>
        <span style={{ fontSize: 12, color: item.stock <= 10 ? "#e53935" : "#aaa" }}>
          {item.stock > 0 ? `${item.stock} in stock` : "Sold out"}
        </span>
      </div>

      <button
        onClick={handleAdd}
        disabled={item.stock === 0}
        style={{
          width: "100%", padding: "11px 0",
          background: added ? colors.skyBlue : sizeError ? "#e53935" : item.stock === 0 ? "#ccc" : colors.courtGreen,
          color: "#fff", border: "none", borderRadius: 10,
          fontSize: 14, fontWeight: 700,
          cursor: item.stock === 0 ? "not-allowed" : "pointer",
          transition: "background 0.2s", fontFamily: fonts.body,
        }}
      >
        {added ? "✓ Added!" : item.stock === 0 ? "Out of Stock" : isApparel && !size ? "Pick a Size First" : "Add to Cart"}
      </button>
    </div>
  );
}
