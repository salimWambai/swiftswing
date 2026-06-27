import { useState } from "react";
import { useApp } from "../context/AppContext";
import { colors, fonts } from "../styles/tokens";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "membership", label: "Membership" },
  { id: "merch", label: "Shop" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ currentPage, setPage, onCartOpen }) {
  const { cartCount } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "linear-gradient(135deg, #1C3A25 0%, #1A4A70 100%)",
        boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
        padding: "0 28px", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: 66,
      }}>
        {/* Logo */}
        <div
          onClick={() => setPage("home")}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", textDecoration: "none" }}
        >
          <span style={{ fontSize: 26 }}>🎾</span>
          <div>
            <div style={{ color: colors.neonLime, fontWeight: 900, fontSize: 21, letterSpacing: 0.5, fontFamily: fonts.display, lineHeight: 1 }}>
              SwiftSwing
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9, letterSpacing: 3, textTransform: "uppercase" }}>
              Tennis Club · Kaduna
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              style={{
                background: currentPage === item.id ? "rgba(200,241,53,0.18)" : "transparent",
                border: currentPage === item.id ? `1px solid ${colors.neonLime}` : "1px solid transparent",
                color: currentPage === item.id ? colors.neonLime : "rgba(255,255,255,0.82)",
                padding: "7px 15px", borderRadius: "20px",
                cursor: "pointer", fontSize: 13, fontWeight: 500,
                transition: "all 0.2s", fontFamily: fonts.body,
              }}
            >
              {item.label}
            </button>
          ))}

          {/* Cart button */}
          <button
            onClick={onCartOpen}
            style={{
              marginLeft: 8, position: "relative",
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff", padding: "7px 15px",
              borderRadius: "20px", cursor: "pointer",
              fontSize: 13, fontWeight: 600, fontFamily: fonts.body,
              display: "flex", alignItems: "center", gap: 6,
            }}
          >
            🛒 Cart
            {cartCount > 0 && (
              <span style={{
                background: colors.neonLime, color: colors.deepForest,
                borderRadius: "50%", width: 18, height: 18,
                fontSize: 10, fontWeight: 900,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none", background: "none", border: "none",
              color: "#fff", fontSize: 22, cursor: "pointer", marginLeft: 8,
            }}
            className="hamburger"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: 66, left: 0, right: 0, zIndex: 99,
          background: "#1C3A25", padding: "12px 0",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => { setPage(item.id); setMenuOpen(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left",
                padding: "12px 28px", background: "none", border: "none",
                color: currentPage === item.id ? colors.neonLime : "rgba(255,255,255,0.85)",
                fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: fonts.body,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hamburger { display: block !important; }
          nav > div > button:not(.hamburger) { display: none; }
        }
      `}</style>
    </>
  );
}
