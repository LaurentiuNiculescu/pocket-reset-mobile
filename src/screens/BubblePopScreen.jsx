import { useEffect, useRef, useState } from "react";
import { COLORS } from "../theme.js";
import { tapHaptic } from "../lib/haptics.js";
import CompletionView from "./CompletionView.jsx";

const BUBBLE_COLORS = ["#4FC3F7", "#CE93D8", "#A5D6A7", "#FFCC80", "#80DEEA", "#F48FB1"];

export default function BubblePopScreen({ onBack }) {
  const canvasRef = useRef(null);
  const bubblesRef = useRef([]);
  const finishedRef = useRef(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          finishedRef.current = true;
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let nextId = 0;
    let raf;
    let lastSpawn = 0;

    const frame = (ts) => {
      ctx.clearRect(0, 0, w, h);
      if (!finishedRef.current) {
        bubblesRef.current = bubblesRef.current
          .map((b) => ({ ...b, y: b.y - b.speed }))
          .filter((b) => b.y + b.r > 0);

        if (bubblesRef.current.length < 12 && ts - lastSpawn > 140 && Math.random() < 0.7) {
          lastSpawn = ts;
          const r = Math.random() * 26 + 22;
          bubblesRef.current.push({
            id: nextId++,
            x: r + Math.random() * Math.max(w - 2 * r, r),
            y: h + r,
            r,
            color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)],
            speed: Math.random() * 2.5 + 1.5,
          });
        }
      }
      for (const b of bubblesRef.current) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = b.color + "26";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.28, b.y - b.r * 0.28, b.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.32)";
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const onPop = (e) => {
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;
    const hit = bubblesRef.current.find((b) => Math.hypot(b.x - x, b.y - y) <= b.r + 8);
    if (hit) {
      bubblesRef.current = bubblesRef.current.filter((b) => b.id !== hit.id);
      setScore((s) => s + 1);
      tapHaptic();
    }
  };

  return (
    <div className="screen" style={{ position: "relative" }}>
      {finished ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CompletionView emoji="🫧" title="Nice!" subtitle={`You popped ${score} bubbles`} accent="#4FC3F7" onBack={onBack} />
        </div>
      ) : (
        <>
          <canvas ref={canvasRef} onPointerDown={onPop} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px" }}>
            <button onClick={onBack} style={{ color: COLORS.textMuted, fontSize: 14 }}>← Back</button>
            <div style={{ color: "#4FC3F7", fontWeight: 700, fontSize: 20 }}>🫧 {score}</div>
            <div style={{ color: COLORS.textMuted, fontSize: 16 }}>{secondsLeft}s</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative", textAlign: "center", color: COLORS.hint, fontSize: 13, paddingBottom: 24 }}>
            Tap the bubbles
          </div>
        </>
      )}
    </div>
  );
}
