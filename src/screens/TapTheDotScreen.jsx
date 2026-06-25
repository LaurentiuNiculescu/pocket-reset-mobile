import { useEffect, useRef, useState } from "react";
import { COLORS } from "../theme.js";
import { tapHaptic } from "../lib/haptics.js";
import CompletionView from "./CompletionView.jsx";

const DOT = "#CE93D8";
const RADIUS = 46;
const HUD = 70;

export default function TapTheDotScreen({ onBack }) {
  const canvasRef = useRef(null);
  const posRef = useRef({ x: -1, y: -1 });
  const sizeRef = useRef({ w: 0, h: 0 });
  const finishedRef = useRef(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [finished, setFinished] = useState(false);

  const randomPos = () => {
    const { w, h } = sizeRef.current;
    if (w <= 0 || h <= 0) return { x: -1, y: -1 };
    return {
      x: RADIUS + Math.random() * (w - 2 * RADIUS),
      y: HUD + RADIUS + Math.random() * (h - HUD - RADIUS - 50),
    };
  };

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

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (posRef.current.x < 0) posRef.current = randomPos();
    };
    resize();
    window.addEventListener("resize", resize);

    let raf;
    const frame = (ts) => {
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);
      const p = posRef.current;
      if (p.x > 0) {
        const alpha = 0.18 + 0.3 * (0.5 + 0.5 * Math.sin(ts / 480));
        ctx.beginPath();
        ctx.arc(p.x, p.y, RADIUS * 1.55, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(206,147,216,${alpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
        ctx.fillStyle = DOT;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x - RADIUS * 0.24, p.y - RADIUS * 0.24, RADIUS * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.28)";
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

  const onTap = (e) => {
    if (finishedRef.current) return;
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;
    const p = posRef.current;
    if (p.x > 0 && Math.hypot(p.x - x, p.y - y) <= RADIUS + 14) {
      setScore((s) => s + 1);
      posRef.current = randomPos();
      tapHaptic();
    }
  };

  return (
    <div className="screen" style={{ position: "relative" }}>
      {finished ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CompletionView emoji="🎯" title="Sharp!" subtitle={`You tapped ${score} times`} accent={DOT} onBack={onBack} />
        </div>
      ) : (
        <>
          <canvas ref={canvasRef} onPointerDown={onTap} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
          <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px" }}>
            <button onClick={onBack} style={{ color: COLORS.textMuted, fontSize: 14 }}>← Back</button>
            <div style={{ color: DOT, fontWeight: 700, fontSize: 20 }}>🎯 {score}</div>
            <div style={{ color: COLORS.textMuted, fontSize: 16 }}>{secondsLeft}s</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative", textAlign: "center", color: COLORS.hint, fontSize: 13, paddingBottom: 24 }}>
            Tap the dot
          </div>
        </>
      )}
    </div>
  );
}
