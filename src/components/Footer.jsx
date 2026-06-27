import { colors, fonts } from "../styles/tokens";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "membership", label: "Membership" },
  { id: "merch", label: "Shop" },
  { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export default function Footer({ setPage }) {
  return (
    <footer style={{ background: "#0a1810", color: "rgba(255,255,255,0.65)", padding: "56px 28px 28px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 36, marginBottom: 40,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 24 }}>🎾</span>
              <div>
                <div style={{ color: colors.neonLime, fontWeight: 900, fontSize: 18, fontFamily: fonts.display }}>SwiftSwing</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, letterSpacing: 3, textTransform: "uppercase" }}>Tennis Club</div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.8, margin: "0 0 16px", color: "rgba(255,255,255,0.55)" }}>
              Kaduna's premier tennis destination. Serving excellence from the heart of Murtala Square since 2026.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {["Instagram", "Facebook", "X"].map((s) => (
                <span key={s} style={{
                  background: "rgba(255,255,255,0.08)", borderRadius: 8,
                  padding: "5px 10px", fontSize: 11, color: "rgba(255,255,255,0.5)",
                  cursor: "pointer", fontWeight: 600,
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: colors.neonLime, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", margin: "0 0 16px", fontFamily: fonts.body }}>
              Quick Links
            </h4>
            {NAV_ITEMS.map((n) => (
              <div key={n.id} style={{ marginBottom: 8 }}>
                <button
                  onClick={() => setPage(n.id)}
                  style={{
                    background: "none", border: "none",
                    color: "rgba(255,255,255,0.6)", cursor: "pointer",
                    fontSize: 14, padding: 0, fontFamily: fonts.body,
                    transition: "color 0.2s",
                  }}
                >
                  {n.label}
                </button>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: colors.neonLime, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", margin: "0 0 16px", fontFamily: fonts.body }}>
              Contact
            </h4>
            {[
            {
    icon: "📍",
    title: "Visit Us",
    detail: "Murtala Square, Kaduna",
  
  },
  {
  icon: "📞",
  title: "Call Us",
  detail: "+234 90 3317 9137",
  href: "tel:+2349033179137",
},
{
  icon: "📞",
  title: "Call Us",
  detail: "+234 90 1525 7094",
  href: "tel:+2349015257094",
},
{
  icon: "✉️",
  title: "Email Us",
  detail: "swiftswingtennis@gmail.com",
  href: "mailto:swiftswingtennis@gmail.com",
},
            ].map((c) => (
              <div key={c.icon} style={{ display: "flex", gap: 10, marginBottom: 12, fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
                <span>{c.icon}</span>
                <span>
                  <a href={c.href} style={{ color: "inherit", textDecoration: "none" }}>
                    {c.title}
                  </a>
                  <div>{c.detail}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{c.sub}</div>
                </span>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <h4 style={{ color: colors.neonLime, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", margin: "0 0 16px", fontFamily: fonts.body }}>
              Opening Hours
            </h4>
            {[
              ["Monday – Friday", "6:00am – 9:00pm"],
              ["Saturday", "7:00am – 8:00pm"],
              ["Sunday", "8:00am – 6:00pm"],
              ["Public Holidays", "9:00am – 5:00pm"],
            ].map(([day, time]) => (
              <div key={day} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1, fontWeight: 600 }}>{day}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", marginTop: 1 }}>{time}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: 22,
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 10,
        }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
            © 2026 SwiftSwing Tennis Club, Kaduna. All rights reserved.
          </span>
          <span style={{ fontSize: 13, color: colors.neonLime, fontWeight: 700, fontFamily: fonts.display }}>
            🎾 Serve. Rally. Win.
          </span>
        </div>
      </div>
    </footer>
  );
}
