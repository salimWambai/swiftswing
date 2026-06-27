import TennisBallCanvas from "../components/TennisBallCanvas";
import CourtLines from "../components/CourtLines";
import { s, colors, fonts } from "../styles/tokens";

export default function HomePage({ setPage }) {
  return (
    <div>
      {/* ── HERO ── */}
      <div style={{
        position: "relative", minHeight: "90vh",
        background: "linear-gradient(150deg, #071a0d 0%, #0f2a18 35%, #0d2140 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", flexDirection: "column", textAlign: "center",
        padding: "80px 24px 120px",
      }}>
        <CourtLines />
        <TennisBallCanvas />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(200,241,53,0.12)", border: "1px solid rgba(200,241,53,0.35)",
            borderRadius: 30, padding: "7px 18px", marginBottom: 28,
            fontSize: 13, fontWeight: 700, color: colors.neonLime, letterSpacing: 1.5,
            textTransform: "uppercase",
          }}>
            🎾 Murtala Square, Kaduna — Est. 2026
          </div>

          <h1 style={{
            color: "#fff", fontSize: "clamp(46px, 8vw, 100px)",
            fontWeight: 900, letterSpacing: -3, fontFamily: fonts.display,
            lineHeight: 1.02, margin: "0 0 22px",
            textShadow: "0 4px 40px rgba(0,0,0,0.5)",
          }}>
            <span style={{ color: colors.neonLime }}>Swift</span>Swing<br />
            <span style={{ fontSize: "0.58em", fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: -1 }}>Tennis Club</span>
          </h1>

          <p style={{
            color: "rgba(255,255,255,0.7)", fontSize: "clamp(16px, 2.2vw, 21px)",
            maxWidth: 580, margin: "0 auto 44px", lineHeight: 1.65, fontFamily: fonts.body,
          }}>
            Kaduna's premier tennis destination — world-class courts, certified coaches, and a community that rallies together.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={s.btnPrimary} onClick={() => setPage("membership")}>
              Join the Club
            </button>
            <button style={s.btnOutline} onClick={() => setPage("about")}>
              Discover More
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2,
          background: "rgba(0,0,0,0.45)", backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "flex", justifyContent: "center",
          padding: "20px 24px", gap: "clamp(24px, 6vw, 80px)", flexWrap: "wrap",
        }}>
          {[
            ["2", "Pro Courts"],
            ["20+", "Active Members"],
            ["15", "Certified Coaches"],
            ["2026", "Est. in Kaduna"],
          ].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ color: colors.neonLime, fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 900, fontFamily: fonts.display, lineHeight: 1 }}>
                {num}
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginTop: 4, fontFamily: fonts.body }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHY SWIFTSWING ── */}
      <div style={{ background: "#fff", padding: "88px 28px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 style={s.sectionTitle}>Why SwiftSwing?</h2>
            <p style={{ ...s.sectionSub, maxWidth: 540, margin: "10px auto 0" }}>
              More than a club — a community built on passion, precision, and the love of the game.
            </p>
          </div>

          <div style={s.grid3}>
            {[
              { icon: "🏟️", title: "World-Class Courts", desc: "2 floodlit hard courts with premium acrylic surfaces, maintained to international standards every week." },
              { icon: "🏆", title: "Expert Coaching", desc: "ITF-certified coaches for every level — from first-timers to competitive tournament players." },
              { icon: "🌍", title: "Vibrant Community", desc: "Weekly social matches, inter-club tournaments, and events that make every member feel at home." },
              { icon: "📍", title: "Prime Location", desc: "Nestled at Murtala Square — the beating heart of Kaduna's sporting and social scene." },
              { icon: "👨‍👩‍👧", title: "Family Friendly", desc: "Junior academies, family memberships, and holiday clinics for players of all ages." },
              { icon: "🔐", title: "Safe & Secure", desc: "24/7 security, CCTV, well-lit facilities, and a warm welcoming environment for everyone." },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  ...s.card, transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 8px 36px rgba(0,0,0,0.13)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 38, marginBottom: 14 }}>{item.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: colors.deepForest, margin: "0 0 8px", fontFamily: fonts.body }}>
                  {item.title}
                </h3>
                <p style={{ color: "#666", fontSize: 14, margin: 0, lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MEMBERSHIP TEASER ── */}
      <div style={{ background: "linear-gradient(135deg, #1C3A25 0%, #1A4A70 100%)", padding: "72px 28px", textAlign: "center" }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 14px" }}>
            Ready to play? <span style={{ color: colors.neonLime }}>Start today.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", marginBottom: 32, fontSize: 16, lineHeight: 1.7, fontFamily: fonts.body }}>
            Membership plans from ₦25,000/month. Your first trial session is completely free — no strings attached.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={s.btnPrimary} onClick={() => setPage("membership")}>View Plans & Join</button>
            <button style={s.btnOutline} onClick={() => setPage("contact")}>Book a Free Trial</button>
          </div>
        </div>
      </div>

      {/* ── SHOP TEASER ── */}
      <div style={{ background: "#f0f9f2", padding: "72px 28px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <div style={{ ...s.badge(colors.courtGreen), marginBottom: 14 }}>New Arrivals</div>
            <h2 style={{ ...s.sectionTitle, marginBottom: 14 }}>Official SwiftSwing Gear</h2>
            <p style={{ color: "#666", lineHeight: 1.7, marginBottom: 28, fontSize: 15, fontFamily: fonts.body }}>
              Rep the club on and off the court. From premium training apparel to equipment accessories — all branded and built to perform.
            </p>
            <button style={s.btnGreen} onClick={() => setPage("merch")}>Shop the Collection →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {["👕 Classic Tee · ₦4,500", "🧢 Pro Cap · ₦3,200", "🎒 Racket Bag · ₦15,000", "🧥 Club Hoodie · ₦9,500"].map((item) => (
              <div key={item} style={{
                ...s.card, padding: "20px 16px", textAlign: "center",
                fontSize: 14, fontWeight: 600, color: colors.deepForest, lineHeight: 1.5,
              }}>
                {item.split(" · ").map((part, i) => (
                  <div key={i} style={{ color: i === 1 ? colors.courtGreen : colors.deepForest }}>{part}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
