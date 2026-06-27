import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";

const CONTACT_ITEMS = [
  {
    icon: "📞",
    title: "Call Us",
    detail: "+234 90 3317 9137",
    sub: "Mon–Fri, 8am – 6pm",
    href: "tel:+234 90 3317 9137",
  },
  {
    icon: "✉️",
    title: "Email Us",
    detail: "swiftswingtennis@gmail.com",
    sub: "We reply within 24 hours",
    href: "mailto:swiftswingtennis@gmail.com",
  },
  {
    icon: "📍",
    title: "Visit Us",
    detail: "Murtala Square, Kaduna",
    sub: "Club open 7 days a week",
    href: "https://maps.google.com/?q=Murtala+Square+Kaduna",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    detail: "+234 90 1525 7094",
    sub: "Quick replies on WhatsApp",
    href: "https://wa.me/+2349015257094?text=Hello%20SwiftSwing%20Tennis%20Club!",
  },
  {
    icon: "📸",
    title: "Instagram",
    detail: "@SwiftSwingTennis",
    sub: "Follow us for updates & highlights",
    href: "https://instagram.com/SwiftSwingTennis",
  },
  {
    icon: "👍",
    title: "Facebook",
    detail: "SwiftSwing Tennis Club",
    sub: "Like our page for events & news",
    href: "https://facebook.com/SwiftSwingTennis",
  },
];

export default function ContactPage() {
  const { showToast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim() || form.message.length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      showToast("Message sent! We'll reply within 24 hours 🎾");
    }, 1200);
  };

  const update = (key, val) => {
    setForm((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: null }));
  };

  const inputStyle = (hasError) => ({
    ...s.input,
    borderColor: hasError ? "#e53935" : "#d0d0d0",
  });

  return (
    <div style={{ background: "#f0f9f2", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f2a18 0%, #0d2140 100%)",
        padding: "64px 28px", textAlign: "center",
      }}>
        <h1 style={{ color: "#fff", fontSize: "clamp(30px, 5vw, 58px)", fontWeight: 900, fontFamily: fonts.display, margin: "0 0 12px" }}>
          Get In <span style={{ color: colors.neonLime }}>Touch</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.7, fontFamily: fonts.body }}>
          Questions? Want to visit? Just want to talk tennis? We're always here.
        </p>
      </div>

      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "64px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 36, alignItems: "start" }}>

          {/* ── CONTACT FORM ── */}
          <div style={s.card}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 60, marginBottom: 16 }}>🎾</div>
                <h3 style={{ color: colors.courtGreen, fontFamily: fonts.display, fontSize: 24, margin: "0 0 10px" }}>
                  Message Sent!
                </h3>
                <p style={{ color: "#555", lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
                  Thanks, <strong>{form.name}</strong>! Our team will get back to you at{" "}
                  <strong>{form.email}</strong> within 24 hours.
                </p>
                <button
                  style={s.btnGreen}
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: fonts.display, color: colors.deepForest, margin: "0 0 24px", fontSize: 20 }}>
                  Send us a message
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 0 }}>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 5 }}>
                      Full Name *
                    </label>
                    <input
                      style={inputStyle(errors.name)}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                    />
                    {errors.name && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.name}</span>}
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 5 }}>
                      Email Address *
                    </label>
                    <input
                      style={inputStyle(errors.email)}
                      type="email"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                    {errors.email && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.email}</span>}
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 5 }}>
                    Subject *
                  </label>
                  <select
                    style={{ ...inputStyle(errors.subject), cursor: "pointer" }}
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                  >
                    <option value="">Select a topic...</option>
                    <option>Membership Enquiry</option>
                    <option>Book a Coaching Session</option>
                    <option>Court Booking</option>
                    <option>Events &amp; Tournaments</option>
                    <option>Book a Free Trial</option>
                    <option>Merchandise Order</option>
                    <option>General Enquiry</option>
                  </select>
                  {errors.subject && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.subject}</span>}
                </div>

                <div style={{ marginBottom: 22 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#333", display: "block", marginBottom: 5 }}>
                    Message *
                  </label>
                  <textarea
                    style={{ ...s.textarea, borderColor: errors.message ? "#e53935" : "#d0d0d0" }}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                  />
                  {errors.message && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors.message}</span>}
                </div>

                <button
                  style={{ ...s.btnGreen, width: "100%", fontSize: 15, padding: "13px 0", opacity: sending ? 0.7 : 1 }}
                  onClick={handleSubmit}
                  disabled={sending}
                >
                  {sending ? "Sending..." : "Send Message 🎾"}
                </button>
              </>
            )}
          </div>

          {/* ── CONTACT INFO CARDS (all clickable) ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {CONTACT_ITEMS.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    ...s.card,
                    display: "flex", gap: 14, alignItems: "center",
                    padding: "16px 18px",
                    transition: "box-shadow 0.2s, transform 0.18s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.13)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 11,
                    background: "linear-gradient(135deg, #e8f5e9, #e3f2fd)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, flexShrink: 0,
                  }}>
                    {c.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: colors.deepForest, fontSize: 13, fontFamily: fonts.body }}>
                      {c.title}
                    </div>
                    <div style={{ color: colors.skyBlue, fontSize: 14, fontWeight: 600, marginTop: 1 }}>
                      {c.detail}
                    </div>
                    <div style={{ color: "#aaa", fontSize: 11, marginTop: 1 }}>{c.sub}</div>
                  </div>
                  <span style={{ color: "#ccc", fontSize: 16, flexShrink: 0 }}>↗</span>
                </div>
              </a>
            ))}

            {/* Free trial CTA */}
            <div style={{
              background: "linear-gradient(135deg, #1C3A25, #1A4A70)",
              borderRadius: 16, padding: "22px 20px",
              color: "#fff", textAlign: "center", marginTop: 4,
            }}>
              <div style={{ fontSize: 30, marginBottom: 8 }}>🎾</div>
              <h4 style={{ fontFamily: fonts.display, margin: "0 0 6px", fontSize: 17, color: "#fff" }}>
                First visit is free!
              </h4>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", margin: "0 0 14px", lineHeight: 1.6 }}>
                Drop in for a no-obligation trial session. Bring your racket and your energy.
              </p>
              <span style={{ color: colors.neonLime, fontWeight: 700, fontSize: 13 }}>
                Select "Book a Free Trial" in the form above →
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
