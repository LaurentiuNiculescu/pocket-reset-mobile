import { useEffect, useState } from "react";
import { COLORS } from "../theme.js";

const FOCUS_COLORS = ["#006D77", "#3D405B", "#1A3A5C", "#4A3728", "#2D4A3E", "#3B2F4A"];

export default function ColourFocusScreen({ onBack }) {
  const [colorIndex, setColorIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [finished, setFinished] = useState(false);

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
    const t = setInterval(() => {
      setColorIndex((c) => (c + 1) % FOCUS_COLORS.length);
    }, 9000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="screen"
      style={{
        alignItems: "center",
        justifyContent: "center",
        background: FOCUS_COLORS[colorIndex],
        transition: "background-color 3s ease",
      }}
    >
      <button
        onClick={onBack}
        style={{ position: "absolute", top: "calc(var(--safe-top) + 8px)", left: 12, color: "rgba(255,255,255,0.55)", fontSize: 14, padding: 8 }}
      >
        ← Back
      </button>

      {finished ? (
        <div className="pr-fade" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64 }}>✨</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", marginTop: 20 }}>Reset complete</div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>
            Your mind has been refreshed
          </div>
          <button
            onClick={onBack}
            style={{
              marginTop: 40,
              padding: "12px 28px",
              borderRadius: 16,
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
              fontSize: 16,
            }}
          >
            Done
          </button>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "0 40px" }}>
          <div style={{ fontSize: 24, fontWeight: 300, color: "#fff", letterSpacing: 0.5 }}>
            Focus on the colour
          </div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", marginTop: 12 }}>
            Let your thoughts drift past
          </div>
          <div style={{ fontSize: 60, fontWeight: 200, color: "rgba(255,255,255,0.4)", marginTop: 60 }}>
            {secondsLeft}
          </div>
        </div>
      )}
    </div>
  );
}
