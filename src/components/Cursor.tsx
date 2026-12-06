"use client";
import { useEffect, useRef } from "react";

/** Halo lumineux qui suit la souris (desktop uniquement). */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, id = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      id = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move);
    id = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(id);
    };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
