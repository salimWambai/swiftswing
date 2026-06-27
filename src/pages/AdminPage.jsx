import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import AdminMembers from "../admin/AdminMembers";
import AdminPricing from "../admin/AdminPricing";
import AdminMerch   from "../admin/AdminMerch";
import AdminOrders  from "../admin/AdminOrders";

const ADMIN_PASSWORD = "admin123";

function LoginGate({ onLogin }) {
  const [pwd, setPwd]       = useState("");
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      if (pwd === ADMIN_PASSWORD) {
        onLogin();
      } else {
        setError("Incorrect password. Please try again.");
        setLoading(false);
        setPwd("");
      }
    }, 600);
  };

  return (
    <div style={{
      minHeight: "80vh", display: "flex",
      alignItems: "center", justifyContent: "center",
      background: "#f0f9f2", padding: 24,
    }}>
      <div style={{ ...s.card, maxWidth: 400, width: "100%", textAlign: "center" }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: "linear-gradient(135deg, #1C3A25, #1A4A70)",
          margin: "0 auto 20px",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30,
        }}>
          🔐
        </div>
        <h2 style={{ fontFamily: fonts.display, color: colors.deepForest, margin: "0 0 6px", fontSize: 24 }}>
          Admin Access
        </h2>
        <p style={{ color: "#888", fontSize: 14, margin: "0 0 28px", lineHeight: 1.5 }}>
          Restricted to SwiftSwing staff only.
        </p>

        <input
          style={{
            ...s.input,
            textAlign: "center", fontSize: 18, letterSpacing: 6,
            borderColor: error ? "#e53935" : "#d0d0d0",
            marginBottom: 8,
          }}
          type="password"
          placeholder="••••••••"
          value={pwd}
          onChange={(e) => { setPwd(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          autoFocus
        />
        {error && <p style={{ color: "#e53935", fontSize: 13, margin: "0 0 12px" }}>{error}</p>}

        <button
          style={{ ...s.btnGreen, width: "100%", fontSize: 15, padding: "13px 0", marginTop: error ? 0 : 8, opacity: loading ? 0.7 : 1 }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Verifying..." : "Login to Dashboard"}
        </button>

        <p style={{ color: "#ccc", fontSize: 11, marginTop: 16 }}>
          Demo password: <code style={{ background: "#f5f5f5", padding: "2px 6px", borderRadius: 4, color: "#888" }}>admin123</code>
        </p>
      </div>
    </div>
  );
}

const TABS = [
  { id: "orders",  label: "Orders",  icon: "📦" },
  { id: "members", label: "Members", icon: "👥" },
  { id: "pricing", label: "Pricing", icon: "💰" },
  { id: "merch",   label: "Merch",   icon: "🛒" },
];

export default function AdminPage() {
  const { members, merch, prices, orders } = useApp();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab,  setActiveTab]  = useState("orders");

  if (!isLoggedIn) return <LoginGate onLogin={() => setIsLoggedIn(true)} />;

  const tabCounts = {
    orders:  orders.length,
    members: members.length,
    pricing: Object.keys(prices).length,
    merch:   merch.length,
  };

  const tabContent = {
    orders:  <AdminOrders />,
    members: <AdminMembers />,
    pricing: <AdminPricing />,
    merch:   <AdminMerch />,
  };

  // Pending orders badge
  const pendingCount = orders.filter((o) => o.status === "pending").length;

  return (
    <div style={{ background: "#f0f9f2", minHeight: "100vh" }}>
      {/* Dashboard header */}
      <div style={{ background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)", padding: "36px 28px" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ color: "#fff", fontFamily: fonts.display, fontSize: 28, margin: "0 0 4px" }}>
              Admin Dashboard
            </h1>
            <p style={{ color: "rgba(255,255,255,0.5)", margin: 0, fontSize: 13 }}>
              SwiftSwing Tennis Club — Staff Portal
            </p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            style={{
              background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.75)", padding: "9px 20px", borderRadius: 10,
              cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: fonts.body,
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "32px 28px" }}>
        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 28,
          background: "#fff", borderRadius: 14, padding: 6,
          border: "1px solid #e8f5e9", width: "fit-content",
          boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          flexWrap: "wrap",
        }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "11px 20px", borderRadius: 10, border: "none",
                cursor: "pointer", fontWeight: 700, fontSize: 14,
                background: activeTab === tab.id ? colors.courtGreen : "transparent",
                color: activeTab === tab.id ? "#fff" : "#666",
                transition: "all 0.2s",
                display: "flex", alignItems: "center", gap: 6,
                fontFamily: fonts.body, position: "relative",
              }}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              <span style={{
                background: activeTab === tab.id ? "rgba(255,255,255,0.22)" : "#f0f0f0",
                color: activeTab === tab.id ? "#fff" : "#888",
                borderRadius: 10, padding: "1px 7px",
                fontSize: 11, fontWeight: 700, minWidth: 20, textAlign: "center",
              }}>
                {tabCounts[tab.id]}
              </span>
              {/* Pending badge on Orders tab */}
              {tab.id === "orders" && pendingCount > 0 && activeTab !== "orders" && (
                <span style={{
                  position: "absolute", top: -4, right: -4,
                  background: "#e53935", color: "#fff",
                  borderRadius: "50%", width: 16, height: 16,
                  fontSize: 9, fontWeight: 900,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {pendingCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div>{tabContent[activeTab]}</div>
      </div>
    </div>
  );
}
