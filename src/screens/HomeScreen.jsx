import { COLORS } from "../theme.js";
import { tapHaptic } from "../lib/haptics.js";

export default function HomeScreen({ activity, onShuffle, onStart, onBrowse, onAbout }) {
  return (
    <div className="screen" style={{ alignItems: "center", padding: "0 28px" }}>
      <div style={{ width: "100%", textAlign: "right", paddingTop: 8 }}>
        <button onClick={onAbout} style={{ color: COLORS.textMuted, fontSize: 14, padding: 8 }}>
          Support
        </button>
      </div>

      <div style={{ textAlign: "center", marginTop: 24 }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: COLORS.textLight, letterSpacing: 0.5 }}>
          Pocket Reset
        </div>
        <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 6 }}>
          Your 60-second mental detox
        </div>
      </div>

      <div
        style={{
          width: "100%",
          height: 230,
          marginTop: 44,
          background: COLORS.surface,
          borderRadius: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 56 }}>{activity.emoji}</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: activity.accent, marginTop: 14 }}>
          {activity.name}
        </div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 8, lineHeight: 1.45 }}>
          {activity.description}
        </div>
      </div>

      <button
        onClick={() => {
          tapHaptic();
          onStart();
        }}
        style={{
          width: "100%",
          height: 58,
          marginTop: 36,
          borderRadius: 18,
          background: activity.accent,
          color: COLORS.bg,
          fontSize: 18,
          fontWeight: 600,
        }}
      >
        Start Reset &nbsp;→
      </button>

      <button
        onClick={onBrowse}
        style={{
          width: "100%",
          height: 50,
          marginTop: 14,
          borderRadius: 18,
          border: `1px solid ${COLORS.border}`,
          color: COLORS.textMuted,
          fontSize: 15,
        }}
      >
        ☰ &nbsp;Browse all activities
      </button>

      <button onClick={onShuffle} style={{ width: "100%", marginTop: 6, padding: 10, color: COLORS.textMuted, fontSize: 14 }}>
        ↺ &nbsp;Shuffle
      </button>

      <div style={{ flex: 1 }} />

      <div style={{ fontSize: 12, color: COLORS.hint }}>📳&nbsp; Shake phone to shuffle</div>
      <img
        src="alpha_logo.png"
        alt="Alpha IT Solutions"
        style={{ height: 46, objectFit: "contain", marginTop: 10, marginBottom: 20, opacity: 0.9 }}
      />
    </div>
  );
}
