import { useApp } from "../context/AppContext";
import { fonts } from "../styles/tokens";

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const bg =
    toast.type === "error" ? "#e53935"
    : toast.type === "info" ? "#1A6FA8"
    : "#2D7A3A";

  return (
    <div style={{
      position: "fixed", bottom: 28, left: "50%",
      transform: "translateX(-50%)",
      background: bg, color: "#fff",
      padding: "13px 30px", borderRadius: "30px",
      fontWeight: 700, fontSize: 14, zIndex: 9999,
      boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
      fontFamily: fonts.body,
      animation: "toastIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      whiteSpace: "nowrap",
    }}>
      {toast.msg}
      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(-50%) translateY(14px) scale(0.9); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
