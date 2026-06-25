import { useEffect, useState } from "react";
import { COLORS } from "../theme.js";
import CompletionView from "./CompletionView.jsx";

const ACCENT = "#4FC3F7";
const PHASES = [
  { label: "Inhale", scale: 0.88 },
  { label: "Hold", scale: 0.88 },
  { label: "Exhale", scale: 0.4 },
  { label: "Hold", scale: 0.4 },
];

export default function BreathingScreen({ onBack }) {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [finished, setFinished] = useState(false);
  const [phase, setPhase] = useState({ label: "Get ready", scale: 0.4 });

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let loopId = null;
    let i = 0;
    const startDelay = setTimeout(() => {
      setPhase(PHASES[0]);
      i = 1;
      loopId = setInterval(() => {
        setPhase(PHASES[i % PHASES.length]);
        i += 1;
      }, 4000);
    }, 500);
    return () => {
      clearTimeout(startDelay);
      if (loopId) clearInterval(loopId);
    };
  }, []);

  return (
    <div className="screen" style={{ alignItems: "center", justifyContent: "center" }}>
      <button
        onClick={onBack}
        style={{ position: "absolute", top: "calc(var(--safe-top) + 8px)", left: 12, color: COLORS.textMuted, fontSize: 14, padding: 8 }}
      >
        ← Back
      </button>

      {finished ? (
        <CompletionView
          emoji="🌊"
          title="Well done"
          subtitle="You completed your breathing reset"
          accent={ACCENT}
          onBack={onBack}
        />
      ) : (
        <>
          <div
            style={{
              width: 280,
              height: 280,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 240,
                height: 240,
                borderRadius: "50%",
                background: ACCENT,
                opacity: 0.18,
                transform: `scale(${phase.scale * 1.15})`,
                transition: "transform 4s ease-in-out",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 240,
                height: 240,
                borderRadius: "50%",
                background: ACCENT,
                transform: `scale(${phase.scale})`,
                transition: "transform 4s ease-in-out",
              }}
            />
            <span style={{ position: "relative", fontSize: 20, fontWeight: 500, color: "#fff" }}>
              {phase.label}
            </span>
          </div>

          <div style={{ fontSize: 52, fontWeight: 200, color: COLORS.textMuted, marginTop: 44 }}>
            {secondsLeft}
          </div>
          <div style={{ fontSize: 13, color: COLORS.border, marginTop: 4 }}>seconds remaining</div>
          <div style={{ fontSize: 12, color: COLORS.border, marginTop: 16 }}>
            Box breathing · 4 · 4 · 4 · 4
          </div>
        </>
      )}
    </div>
  );
}
