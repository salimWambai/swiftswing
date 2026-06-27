import { s, colors, fonts } from "../styles/tokens";

export default function LocationPage() {
  return (
    <div style={{ background: "#f0f9f2", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)",
        padding: "64px 28px", textAlign: "center",
      }}>
        <h1 style={{ color: "#fff", fontSize: "clamp(30px, 5vw, 58px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 12px" }}>
          Find <span style={{ color: colors.neonLime }}>Us</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.7, fontFamily: fonts.body }}>
          Right in the heart of Kaduna — easy to find, impossible to miss.
        </p>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 36, alignItems: "start", marginBottom: 56 }}>
          {/* Info column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Address card */}
            <div style={{
              background: "linear-gradient(145deg, #1C3A25, #1A4A70)",
              borderRadius: 20, padding: "36px 30px", color: "#fff",
            }}>
              <h3 style={{ fontFamily: fonts.display, fontSize: 22, margin: "0 0 24px", color: colors.neonLime }}>
                SwiftSwing Tennis Club
              </h3>
              {[
                { icon: "📍", label: "Address", val: "Murtala Square, Kaduna State, Nigeria" },
                { icon: "📞", label: "Phone", val: "+234 90 1525 7094" },
                { icon: "📞", label: "Phone", val: "+234 90 3317 9137" },
                { icon: "✉️", label: "Email", val: "swiftswingtennis@gmail.com" },
                { icon: "🕐", label: "Weekdays", val: "6:00am – 9:00pm" },
                { icon: "📅", label: "Weekends", val: "Sat 7am–8pm · Sun 8am–6pm" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: 10, color: colors.neonLime, textTransform: "uppercase", letterSpacing: 2, fontWeight: 700, fontFamily: fonts.body }}>
                      {item.label}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.88)", fontSize: 14, marginTop: 2, fontFamily: fonts.body }}>
                      {item.val}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Getting here */}
            <div style={s.card}>
              <h4 style={{ margin: "0 0 18px", color: colors.deepForest, fontFamily: fonts.display, fontSize: 18 }}>
                Getting Here
              </h4>
              {[
                { icon: "🚗", title: "By Car", desc: "Free parking available on-site. Enter from the main Murtala Square roundabout, look for the green SwiftSwing signage." },
                { icon: "🚌", title: "By Bus", desc: "Multiple BRT and minibus routes stop at Murtala Square — a 3-minute walk to the club entrance." },
                { icon: "🏍️", title: "By Okada / Keke", desc: "Tell your rider 'SwiftSwing Tennis, Murtala Square' — every driver in Kaduna knows us!" },
              ].map((t) => (
                <div key={t.title} style={{ display: "flex", gap: 13, marginBottom: 16 }}>
                  <span style={{ fontSize: 24, flexShrink: 0 }}>{t.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: colors.deepForest, marginBottom: 3, fontFamily: fonts.body }}>{t.title}</div>
                    <div style={{ color: "#666", fontSize: 13, lineHeight: 1.6 }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map column */}
          <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.15)" }}>
            <div style={{
              background: "linear-gradient(135deg, #c8f135, #2D7A3A)",
              padding: "14px 22px", display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🗺️</span>
              <span style={{ fontWeight: 700, color: "#1C3A25", fontSize: 15 }}>Murtala Square, Kaduna</span>
              <a
                href="https://maps.google.com/?q=Murtala+Square+Kaduna"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginLeft: "auto", fontSize: 12, color: "#1C3A25",
                  fontWeight: 700, textDecoration: "none",
                  background: "rgba(0,0,0,0.12)", padding: "4px 10px", borderRadius: 8,
                }}
              >
                Open in Maps ↗
              </a>
            </div>
            <iframe
              title="SwiftSwing Tennis Club — Murtala Square Kaduna"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.0!2d7.4335!3d10.5207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104d35e2b6d3ffa5%3A0x0!2sMurtala%20Square%2C%20Kaduna!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng"
              width="100%"
              height="460"
              style={{ border: 0, display: "block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Nearby landmarks */}
        <div>
          <h2 style={{ ...s.sectionTitle, textAlign: "center", marginBottom: 8 }}>Nearby Landmarks</h2>
          <p style={{ textAlign: "center", color: "#888", marginBottom: 36, fontFamily: fonts.body, fontSize: 15 }}>
            Use these to guide your way to us.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { icon: "🏛️", name: "Kaduna State Government House", dist: "~800m north" },
              { icon: "🛍️", name: "UTC Shopping Complex", dist: "~300m east" },
              { icon: "🏥", name: "Barau Dikko Teaching Hospital", dist: "~1.2km west" },
              { icon: "⛽", name: "NNPC Filling Station", dist: "~200m south" },
            ].map((lm) => (
              <div key={lm.name} style={{ ...s.card, textAlign: "center", padding: "20px 16px" }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{lm.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: colors.deepForest, marginBottom: 4 }}>{lm.name}</div>
                <div style={{ color: colors.skyBlue, fontSize: 13, fontWeight: 600 }}>{lm.dist}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
