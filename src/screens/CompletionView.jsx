import { COLORS } from "../theme.js";

export default function CompletionView({ emoji, title, subtitle, accent, onBack }) {
  return (
    <div className="pr-fade" style={{ textAlign: "center" }}>
      <div style={{ fontSize: 64 }}>{emoji}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: accent, marginTop: 20 }}>{title}</div>
      <div style={{ fontSize: 15, color: COLORS.textMuted, marginTop: 8 }}>{subtitle}</div>
      <button
        onClick={onBack}
        style={{
          marginTop: 40,
          padding: "12px 28px",
          borderRadius: 16,
          background: accent,
          color: COLORS.bg,
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        Done
      </button>
    </div>
  );
}
