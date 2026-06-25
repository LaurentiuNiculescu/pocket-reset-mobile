import { COLORS } from "../theme.js";
import { tapHaptic } from "../lib/haptics.js";

export default function PickerScreen({ activities, onSelect, onBack }) {
  return (
    <div className="screen" style={{ padding: "0 22px" }}>
      <button onClick={onBack} style={{ color: COLORS.textMuted, fontSize: 14, padding: "12px 0 4px" }}>
        ← Back
      </button>

      <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.textLight, marginTop: 4 }}>
        Choose your reset
      </div>
      <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 4 }}>
        Pick whatever feels right for this moment
      </div>

      <div style={{ marginTop: 20, overflowY: "auto", paddingBottom: 24 }}>
        {activities.map((a, i) => (
          <button
            key={a.name}
            onClick={() => {
              tapHaptic();
              onSelect(i);
            }}
            style={{
              width: "100%",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: COLORS.surface,
              borderRadius: 20,
              padding: 18,
              marginBottom: 14,
            }}
          >
            <span style={{ fontSize: 30, width: 46, textAlign: "center" }}>{a.emoji}</span>
            <span>
              <span style={{ display: "block", fontSize: 17, fontWeight: 600, color: a.accent }}>{a.name}</span>
              <span style={{ display: "block", fontSize: 12, color: COLORS.textMuted, marginTop: 3, lineHeight: 1.35 }}>
                {a.description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
