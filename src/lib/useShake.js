import { useEffect, useRef } from "react";
import { Motion } from "@capacitor/motion";

// Calls onShake() when the device is shaken. Best-effort: if motion isn't
// available or permission is refused, it simply never fires (the on-screen
// Shuffle button always works as a fallback).
export function useShake(onShake) {
  const last = useRef(0);
  const cb = useRef(onShake);
  cb.current = onShake;

  useEffect(() => {
    let handle = null;
    let cancelled = false;

    async function start() {
      try {
        // iOS 13+ gates device motion behind a permission prompt.
        const DME = window.DeviceMotionEvent;
        if (DME && typeof DME.requestPermission === "function") {
          const res = await DME.requestPermission();
          if (res !== "granted") return;
        }
        handle = await Motion.addListener("accel", (event) => {
          const a = event.accelerationIncludingGravity || event.acceleration;
          if (!a) return;
          const force = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
          const now = Date.now();
          if (force > 22 && now - last.current > 1000) {
            last.current = now;
            cb.current && cb.current();
          }
        });
        if (cancelled && handle) handle.remove();
      } catch {
        // Motion unsupported — ignore.
      }
    }

    start();
    return () => {
      cancelled = true;
      if (handle) handle.remove();
    };
  }, []);
}
