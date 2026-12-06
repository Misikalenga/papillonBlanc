"use client";
import { useEffect, useRef } from "react";

/** Bokeh chaud (rouge / or) et étincelles qui flottent, dessinés sur canvas. */
export default function Bokeh({ count = 40 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, id = 0;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ["255,45,85", "216,182,122", "241,217,166", "180,20,60"];
    const ps = Array.from({ length: count }, (_, i) => {
      const big = i % 3 === 0;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: big ? Math.random() * 40 + 18 : Math.random() * 1.8 + 0.4,
        big,
        vy: big ? -(Math.random() * 0.15 + 0.03) : -(Math.random() * 0.5 + 0.1),
        a: Math.random() * Math.PI * 2,
        c: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y += p.vy;
        p.a += 0.008;
        p.x += Math.sin(p.a) * (p.big ? 0.15 : 0.3);
        if (p.y < -60) { p.y = h + 60; p.x = Math.random() * w; }
        const tw = 0.5 + Math.sin(p.a * 3) * 0.5;
        if (p.big) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, `rgba(${p.c},${0.16 * (0.6 + tw * 0.4)})`);
          g.addColorStop(0.7, `rgba(${p.c},${0.06})`);
          g.addColorStop(1, `rgba(${p.c},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${p.c},${0.3 + tw * 0.6})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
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

  return <canvas ref={ref} className="bokeh" aria-hidden="true" />;
}
