"use client";
import { useEffect, useRef } from "react";

/** Poussière lumineuse flottante sur canvas. */
export default function Particles({ count = 70 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, id = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ps = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -Math.random() * 0.35 - 0.05,
      a: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx + Math.sin(p.a) * 0.2;
        p.y += p.vy;
        p.a += 0.01;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const alpha = 0.35 + Math.sin(p.a * 2) * 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(228,233,241,${alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(255,255,255,.8)";
        ctx.fill();
      }
      if (!reduce) id = requestAnimationFrame(draw);
    };
    draw();
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", resize);
    };
  }, [count]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
