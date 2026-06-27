import { s, colors, fonts } from "../styles/tokens";

const COACHES = [
  {
    name: "Coach Ibrahim Musa",
    role: "Head Coach & Director",
    exp: "18 yrs experience",
    cert: "ITF Level 3",
    emoji: "🏆",
    bio: "Former Nigerian national team player. Specialises in advanced stroke mechanics and competitive tournament preparation. Has produced 12 nationally ranked players.",
  },
  {
    name: "Coach Amaka Eze",
    role: "Junior Development Coach",
    exp: "10 yrs experience",
    cert: "ITF Level 2",
    emoji: "⭐",
    bio: "Passionate youth developer with over 40 junior players going competitive under her programme. Known for building unshakeable mental toughness in young players.",
  },
  {
    name: "Coach Tunde Afolabi",
    role: "Fitness & Conditioning",
    exp: "12 yrs experience",
    cert: "S&C Certified",
    emoji: "💪",
    bio: "Sports science graduate ensuring every SwiftSwing member peaks physically. Runs agility, endurance and injury-prevention programmes tailored to tennis.",
  },
];

const TIMELINE = [
 
  { year: "2026", event: "SwiftSwing founded with Over 20 active members." },
];

export default function AboutPage() {
  return (
    <div style={{ background: "#f0f9f2" }}>
      {/* ── HERO BANNER ── */}
      <div style={{
        background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)",
        padding: "72px 28px", textAlign: "center",
      }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ ...s.badge("#c8f135"), marginBottom: 16, letterSpacing: 2 }}>Est. 2026</div>
          <h1 style={{ color: "#fff", fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 16px" }}>
            About <span style={{ color: colors.neonLime }}>SwiftSwing</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 17, lineHeight: 1.75, fontFamily: fonts.body, margin: 0 }}>
            Let's  rally together — one serve at a time.
          </p>
        </div>
      </div>

      {/* ── STORY ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start", marginBottom: 80 }}>
          <div>
            <h2 style={{ ...s.sectionTitle, marginBottom: 20 }}>Our Story</h2>
            <p style={{ color: "#555", lineHeight: 1.85, marginBottom: 18, fontSize: 15, fontFamily: fonts.body }}>
              SwiftSwing was born in 2026 from a simple conviction: great tennis should be accessible to everyone in Northern Nigeria.
            </p>
            <p style={{ color: "#555", lineHeight: 1.85, marginBottom: 18, fontSize: 15, fontFamily: fonts.body }}>
              Today, what began on two dusty courts has grown into Kaduna's most vibrant sports community — 2 international-standard hard courts, 20+ active members, a full coaching academy, and a clubhouse that hums with energy every morning.
            </p>
            <p style={{ color: "#555", lineHeight: 1.85, fontSize: 15, fontFamily: fonts.body }}>
              We've sent players to national tournaments, hosted inter-state competitions, and built a junior programme that has changed the trajectory of dozens of young lives. SwiftSwing isn't just a club — it's where champions are made and friendships last a lifetime.
            </p>
          </div>

          <div>
            <div style={{
              background: "linear-gradient(145deg, #1C3A25, #1A4A70)",
              borderRadius: 20, padding: "36px 32px", color: "#fff", marginBottom: 20,
            }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>🎾</div>
              <h3 style={{ fontFamily: fonts.display, fontSize: 22, margin: "0 0 10px" }}>Our Mission</h3>
              <p style={{ color: "rgba(255,255,255,0.78)", lineHeight: 1.75, margin: 0, fontSize: 15 }}>
                To build the finest tennis community in Northern Nigeria — developing champions, nurturing talent, and making the sport accessible to every person who picks up a racket.
              </p>
            </div>
            <div style={{ ...s.card }}>
              <h4 style={{ margin: "0 0 14px", color: colors.deepForest, fontFamily: fonts.display, fontSize: 17 }}>Our Values</h4>
              {[
                "Excellence on and off the court",
                "Inclusivity and community spirit",
                "Integrity and fair play always",
                "Continuous growth and learning",
              ].map((v) => (
                <div key={v} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 14, color: "#444", fontFamily: fonts.body }}>
                  <span style={{ color: colors.courtGreen, fontWeight: 900, fontSize: 16 }}>✓</span> {v}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TIMELINE ── */}
        <div style={{ marginBottom: 80 }}>
          <h2 style={{ ...s.sectionTitle, textAlign: "center", marginBottom: 8 }}>Club Timeline</h2>
          <p style={{ ...s.sectionSub, textAlign: "center", marginBottom: 48 }}>
            From two courts to a full club — the SwiftSwing journey.
          </p>
          <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ position: "absolute", left: 64, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${colors.courtGreen}, ${colors.skyBlue})`, borderRadius: 2 }} />
            {TIMELINE.map((t, i) => (
              <div key={t.year} style={{ display: "flex", gap: 24, marginBottom: 32, alignItems: "flex-start" }}>
                <div style={{
                  width: 64, flexShrink: 0, display: "flex", justifyContent: "flex-end", paddingRight: 20, position: "relative",
                }}>
                  <span style={{ fontWeight: 900, fontSize: 15, color: i % 2 === 0 ? colors.courtGreen : colors.skyBlue, fontFamily: fonts.display }}>
                    {t.year}
                  </span>
                  <div style={{
                    position: "absolute", right: -5, top: 4,
                    width: 10, height: 10, borderRadius: "50%",
                    background: i % 2 === 0 ? colors.courtGreen : colors.skyBlue,
                    border: "2px solid #fff",
                    boxShadow: "0 0 0 2px " + (i % 2 === 0 ? colors.courtGreen : colors.skyBlue),
                  }} />
                </div>
                <div style={{ ...s.card, flex: 1, padding: "16px 20px", fontSize: 14, color: "#555", lineHeight: 1.65 }}>
                  {t.event}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── COACHES ── */}
        <h2 style={{ ...s.sectionTitle, textAlign: "center", marginBottom: 8 }}>Meet Our Coaches</h2>
        <p style={{ ...s.sectionSub, textAlign: "center", marginBottom: 48 }}>
          ITF-certified professionals dedicated to elevating your game.
        </p>
        <div style={s.grid3}>
          {COACHES.map((c) => (
            <div key={c.name} style={{ ...s.card, textAlign: "center" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "linear-gradient(135deg, #2D7A3A, #1A6FA8)",
                margin: "0 auto 18px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 30,
              }}>
                {c.emoji}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: colors.deepForest, margin: "0 0 4px", fontFamily: fonts.body }}>{c.name}</h3>
              <p style={{ color: colors.skyBlue, fontSize: 13, fontWeight: 600, margin: "0 0 14px" }}>{c.role}</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                <span style={s.tag}>{c.cert}</span>
                <span style={s.tag}>{c.exp}</span>
              </div>
              <p style={{ color: "#666", fontSize: 13, margin: 0, lineHeight: 1.7 }}>{c.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
