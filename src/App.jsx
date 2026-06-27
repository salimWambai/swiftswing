import { useState, useEffect } from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";

// Pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import MembershipPage from "./pages/MembershipPage";
import MerchPage from "./pages/MerchPage";
import LocationPage from "./pages/LocationPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";

function AppContent() {
  const [page, setPage] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);

  // Secret admin route via hash
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#admin") setPage("admin");
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Listen for internal navigate events
  useEffect(() => {
    const handler = (e) => setPage(e.detail);
    window.addEventListener("navigate", handler);
    return () => window.removeEventListener("navigate", handler);
  }, []);

  const navigate = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (id !== "admin") window.location.hash = "";
  };

  const showNav = page !== "admin";

  const pageMap = {
    home:       <HomePage setPage={navigate} />,
    about:      <AboutPage />,
    membership: <MembershipPage />,
    merch:      <MerchPage />,
    location:   <LocationPage />,
    contact:    <ContactPage />,
    admin:      <AdminPage />,
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", minHeight: "100vh", background: "#f0f9f2" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap"
        rel="stylesheet"
      />
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
        button { font-family: 'Inter', system-ui, sans-serif; }

        /* ── GLOBAL INPUT TEXT FIX ── */
        input, textarea, select {
          color: #1C1C1C !important;
          -webkit-text-fill-color: #1C1C1C !important;
          background-color: #ffffff !important;
        }
        input::placeholder, textarea::placeholder {
          color: #aaa !important;
          -webkit-text-fill-color: #aaa !important;
          opacity: 1;
        }
        /* Chrome autofill override */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: #1C1C1C !important;
          -webkit-box-shadow: 0 0 0px 1000px #ffffff inset !important;
          transition: background-color 5000s ease-in-out 0s;
        }

        /* ── FOCUS RING ── */
        input:focus, select:focus, textarea:focus {
          border-color: #2D7A3A !important;
          box-shadow: 0 0 0 3px rgba(45,122,58,0.14) !important;
          outline: none !important;
        }

        /* ── SELECT DROPDOWN TEXT ── */
        select option {
          color: #1C1C1C;
          background: #ffffff;
        }

        /* ── SCROLLBAR ── */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f0f9f2; }
        ::-webkit-scrollbar-thumb { background: #2D7A3A55; border-radius: 3px; }

        /* ── RESPONSIVE ── */
        @media (max-width: 700px) {
          [data-grid="2"] { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          [data-grid="3"] { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {showNav && (
        <Navbar currentPage={page} setPage={navigate} onCartOpen={() => setCartOpen(true)} />
      )}

      <main>{pageMap[page] || <HomePage setPage={navigate} />}</main>

      {showNav && <Footer setPage={navigate} />}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
