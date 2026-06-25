import { useEffect, useState } from "react";
import { COLORS } from "../theme.js";
import CompletionView from "./CompletionView.jsx";

const ACCENT = "#FFCC80";
const R = 110;
const C = 2 * Math.PI * R;

function playBell() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.7);
  } catch {
    // Audio unavailable — ignore.
  }
}

export default function SilenceTimerScreen({ onBack }) {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setFinished(true);
          playBell();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const progress = secondsLeft / 60;

  return (
    <div className="screen" style={{ alignItems: "center", justifyContent: "center" }}>
      <button
        onClick={onBack}
        style={{ position: "absolute", top: "calc(var(--safe-top) + 8px)", left: 12, color: COLORS.textMuted, fontSize: 14, padding: 8 }}
      >
        ← Back
      </button>

      {finished ? (
        <CompletionView emoji="🔔" title="Time's up" subtitle="You made it through the silence" accent={ACCENT} onBack={onBack} />
      ) : (
        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", width: 240, height: 240, margin: "0 auto" }}>
            <svg width="240" height="240" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="120" cy="120" r={R} fill="none" stroke={COLORS.surface} strokeWidth="10" />
              <circle
                cx="120"
                cy="120"
                r={R}
                fill="none"
                stroke={ACCENT}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
                style={{ transition: "stroke-dashoffset 1s linear" }}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                animation: "pr-pulse 2.2s ease-in-out infinite alternate",
              }}
            >
              <div style={{ fontSize: 62, fontWeight: 200, color: ACCENT }}>{secondsLeft}</div>
              <div style={{ fontSize: 15, color: COLORS.textMuted }}>sec</div>
            </div>
          </div>
          <div style={{ fontSize: 16, fontWeight: 300, color: COLORS.hint, marginTop: 40, letterSpacing: 0.5 }}>
            Breathe. Be still. Just exist.
          </div>
        </div>
      )}
    </div>
  );
}
