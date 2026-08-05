"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  tint: string;
};

const TINTS = ["#ffffff", "#bfe9ff", "#d8c4ff", "#9be8ff", "#ffd9ec"];

/**
 * Parallax starfield with a slow drifting nebula wash. Pure canvas, no deps.
 * Respects prefers-reduced-motion by rendering a single static frame.
 */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let stars: Star[] = [];
    let w = 0;
    let h = 0;

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // clientWidth excludes any scrollbar; using innerWidth here lets the
      // canvas grow the document, which then grows innerWidth again
      w = document.documentElement.clientWidth;
      h = document.documentElement.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // density scales with viewport but stays bounded on huge screens
      const count = Math.min(260, Math.round((w * h) / 7200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.85 + 0.15,
        r: Math.random() * 1.25 + 0.25,
        tint: TINTS[Math.floor(Math.random() * TINTS.length)],
      }));
    };

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        // deeper stars twinkle slower and dimmer — cheap depth cue
        const twinkle = reduced ? 1 : 0.62 + 0.38 * Math.sin(t * 0.9 * s.z + s.x * 0.05);
        ctx.globalAlpha = Math.min(1, s.z * twinkle);
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.z, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.15 && s.z > 0.7) {
          ctx.globalAlpha = 0.13 * twinkle;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * s.z * 5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!reduced) {
          s.y += s.z * 0.055;
          if (s.y > h + 4) {
            s.y = -4;
            s.x = Math.random() * w;
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    const onResize = () => {
      seed();
      if (reduced) draw();
    };

    seed();
    draw();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <canvas ref={ref} className="absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(157,92,255,0.20), transparent 55%)," +
            "radial-gradient(90% 60% at 8% 30%, rgba(53,230,255,0.14), transparent 60%)," +
            "radial-gradient(80% 60% at 95% 70%, rgba(255,62,165,0.10), transparent 60%)",
        }}
      />
    </div>
  );
}
