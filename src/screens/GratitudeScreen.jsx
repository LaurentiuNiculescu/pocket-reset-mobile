import { useState } from "react";
import { COLORS } from "../theme.js";

const ACCENT = "#A5D6A7";
const KEY = "pocket_reset_gratitude";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || ["", "", ""];
  } catch {
    return ["", "", ""];
  }
}

export default function GratitudeScreen({ onBack }) {
  const [words, setWords] = useState(load);
  const [saved, setSaved] = useState(false);

  const setWord = (i, v) => setWords((w) => w.map((x, idx) => (idx === i ? v : x)));
  const canSave = words.some((w) => w.trim() !== "");

  const fieldStyle = {
    width: "100%",
    background: "transparent",
    color: COLORS.textLight,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 14,
    padding: "14px 16px",
    fontSize: 16,
    outline: "none",
  };

  return (
    <div className="screen" style={{ padding: "0 26px", overflowY: "auto" }}>
      <button onClick={onBack} style={{ color: COLORS.textMuted, fontSize: 14, padding: "12px 0 4px" }}>
        ← Back
      </button>

      <div style={{ fontSize: 26, fontWeight: 700, color: ACCENT, marginTop: 12 }}>Gratitude Spark</div>
      <div style={{ fontSize: 15, color: COLORS.textMuted, marginTop: 4 }}>Right now, I'm grateful for…</div>

      {saved ? (
        <div className="pr-fade" style={{ textAlign: "center", marginTop: 36 }}>
          <div style={{ fontSize: 64 }}>🌱</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: ACCENT, marginTop: 18 }}>Beautiful.</div>
          <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 8 }}>Today you're grateful for:</div>
          <div style={{ marginTop: 20 }}>
            {words
              .filter((w) => w.trim() !== "")
              .map((w, i) => (
                <div key={i} style={{ fontSize: 19, color: COLORS.textLight, padding: "5px 0" }}>
                  • {w}
                </div>
              ))}
          </div>
          <button
            onClick={onBack}
            style={{ marginTop: 44, padding: "12px 28px", borderRadius: 16, background: ACCENT, color: COLORS.bg, fontSize: 16, fontWeight: 600 }}
          >
            Done
          </button>
        </div>
      ) : (
        <div style={{ marginTop: 36 }}>
          {["One thing…", "Another thing…", "One more thing…"].map((ph, i) => (
            <input
              key={i}
              value={words[i]}
              onChange={(e) => setWord(i, e.target.value)}
              placeholder={ph}
              style={{ ...fieldStyle, marginBottom: 18 }}
            />
          ))}
          <button
            disabled={!canSave}
            onClick={() => {
              localStorage.setItem(KEY, JSON.stringify(words));
              setSaved(true);
            }}
            style={{
              width: "100%",
              height: 54,
              marginTop: 18,
              borderRadius: 16,
              background: canSave ? ACCENT : "#2E3F4F",
              color: COLORS.bg,
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            Save & Complete ✓
          </button>
        </div>
      )}
    </div>
  );
}
