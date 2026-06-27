import { useState } from "react";
import { useApp } from "../context/AppContext";
import { s, colors, fonts } from "../styles/tokens";
import Modal from "../components/Modal";

function MemberModal({ member, onSave, onClose, prices }) {
  const isNew = !member?.id;
  const [form, setForm] = useState(
    member || { name: "", email: "", phone: "", plan: "standard", notes: "", status: "active" }
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => { if (validate()) onSave(form); };

  const field = (key, label, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>{label}</label>
      <input
        style={{ ...s.input, borderColor: errors[key] ? "#e53935" : "#ddd" }}
        type={type} placeholder={placeholder}
        value={form[key]}
        onChange={(e) => { setForm((p) => ({ ...p, [key]: e.target.value })); if (errors[key]) setErrors((p) => ({ ...p, [key]: null })); }}
      />
      {errors[key] && <span style={{ color: "#e53935", fontSize: 12, display: "block", marginTop: 3 }}>{errors[key]}</span>}
    </div>
  );

  return (
    <Modal title={isNew ? "Add New Member" : `Edit — ${member.name}`} onClose={onClose}>
      {field("name", "Full Name", "text", "e.g. Amina Usman")}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {field("email", "Email", "email", "email@example.com")}
        {field("phone", "Phone", "tel", "08012345678")}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Membership Plan</label>
          <select style={s.input} value={form.plan} onChange={(e) => setForm((p) => ({ ...p, plan: e.target.value }))}>
            {Object.entries(prices).map(([key, plan]) => (
              <option key={key} value={key}>{plan.name} — ₦{plan.price.toLocaleString()}/mo</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Status</label>
          <select style={s.input} value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 22 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#444", display: "block", marginBottom: 5 }}>Notes</label>
        <textarea
          style={s.textarea}
          placeholder="Any notes about this member..."
          value={form.notes}
          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
        />
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button style={{ ...s.btnGreen, flex: 1, padding: "12px 0" }} onClick={handleSave}>
          {isNew ? "Add Member" : "Save Changes"}
        </button>
        <button
          onClick={onClose}
          style={{ ...s.btnSmallOutline, padding: "12px 20px" }}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}

export default function AdminMembers() {
  const { members, prices, saveMember, deleteMember } = useApp();
  const [editTarget, setEditTarget] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [filterPlan, setFilterPlan] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchPlan = filterPlan === "all" || m.plan === filterPlan;
    const matchStatus = filterStatus === "all" || m.status === filterStatus;
    return matchSearch && matchPlan && matchStatus;
  });

  const activeCount = members.filter((m) => m.status === "active").length;
  const monthlyRevenue = members
    .filter((m) => m.status === "active")
    .reduce((sum, m) => sum + (prices[m.plan]?.price || 0), 0);

  const statusColor = { active: colors.courtGreen, inactive: "#888", suspended: "#e53935" };
  const planColor = (plan) => prices[plan]?.color || "#888";

  return (
    <div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Members", val: members.length, icon: "👥", color: colors.courtGreen },
          { label: "Active", val: activeCount, icon: "✅", color: colors.skyBlue },
          { label: "Inactive", val: members.length - activeCount, icon: "⏸️", color: "#888" },
          { label: "Est. Monthly Revenue", val: `₦${monthlyRevenue.toLocaleString()}`, icon: "💰", color: "#E67E22" },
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
        <input
          style={{ ...s.input, maxWidth: 240, flex: "1 1 200px" }}
          placeholder="🔍 Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select style={{ ...s.input, maxWidth: 170 }} value={filterPlan} onChange={(e) => setFilterPlan(e.target.value)}>
          <option value="all">All Plans</option>
          {Object.entries(prices).map(([key, p]) => <option key={key} value={key}>{p.name}</option>)}
        </select>
        <select style={{ ...s.input, maxWidth: 160 }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
        </select>
        <button style={{ ...s.btnGreen, marginLeft: "auto", whiteSpace: "nowrap" }} onClick={() => setShowAdd(true)}>
          + Add Member
        </button>
      </div>

      {/* Member list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 0", color: "#aaa" }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>👤</div>
          <p>No members match your search.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((member) => (
            <div
              key={member.id}
              style={{
                background: "#fff", borderRadius: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f0f0f0",
                display: "flex", alignItems: "center",
                gap: 16, padding: "14px 20px", flexWrap: "wrap",
              }}
            >
              {/* Avatar */}
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: `linear-gradient(135deg, ${planColor(member.plan)}22, ${colors.skyBlue}22)`,
                border: `2px solid ${planColor(member.plan)}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: 14, color: planColor(member.plan),
                flexShrink: 0,
              }}>
                {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 700, color: colors.deepForest, fontSize: 15 }}>{member.name}</div>
                <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>{member.email} · {member.phone}</div>
                {member.notes && <div style={{ color: "#aaa", fontSize: 11, marginTop: 3, fontStyle: "italic" }}>{member.notes}</div>}
              </div>

              {/* Badges */}
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span style={s.badge(planColor(member.plan))}>{prices[member.plan]?.name || member.plan}</span>
                <span style={s.badge(statusColor[member.status] || "#888")}>{member.status}</span>
                <span style={{ color: "#bbb", fontSize: 12 }}>Joined {member.joinDate}</span>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 8 }}>
                <button style={s.btnSmallOutline} onClick={() => setEditTarget(member)}>Edit</button>
                <button style={s.btnDanger} onClick={() => setConfirmDelete(member)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit modal */}
      {editTarget && (
        <MemberModal
          member={editTarget}
          prices={prices}
          onSave={(data) => { saveMember(data); setEditTarget(null); }}
          onClose={() => setEditTarget(null)}
        />
      )}

      {/* Add modal */}
      {showAdd && (
        <MemberModal
          member={null}
          prices={prices}
          onSave={(data) => { saveMember(data); setShowAdd(false); }}
          onClose={() => setShowAdd(false)}
        />
      )}

      {/* Confirm delete */}
      {confirmDelete && (
        <Modal title="Remove Member?" onClose={() => setConfirmDelete(null)} maxWidth={400}>
          <p style={{ color: "#555", lineHeight: 1.6, marginBottom: 24 }}>
            Are you sure you want to remove <strong>{confirmDelete.name}</strong>? This action cannot be undone.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ ...s.btnDanger, flex: 1, padding: "12px 0" }} onClick={() => { deleteMember(confirmDelete.id); setConfirmDelete(null); }}>
              Yes, Remove
            </button>
            <button style={{ ...s.btnSmallOutline, padding: "12px 20px" }} onClick={() => setConfirmDelete(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
