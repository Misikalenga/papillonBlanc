"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Night } from "@/lib/types";

const COUNT = ["Une nuit.", "Deux nuits.", "Trois nuits.", "Quatre nuits.", "Cinq nuits.", "Six nuits.", "Sept nuits."];
import Reveal from "./Reveal";
import SplitText from "./SplitText";

function NightCard({ night, index }: { night: Night; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 150, damping: 15 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);

  return (
    <motion.article
      ref={ref}
      className="night-card"
      style={{ rotateX: rx, rotateY: ry, ["--gx" as string]: gx, ["--gy" as string]: gy }}
      initial={{ opacity: 0, y: 80, clipPath: "inset(30% 0 0 0 round 18px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 18px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      <Image src={night.image} alt={night.title} fill sizes="(max-width: 560px) 90vw, (max-width: 1024px) 45vw, 25vw" className="night-img" />
      <div className="night-shade" />
      <div className="night-body">
        <span className="num">
          {String(index + 1).padStart(2, "0")} / {night.day.toUpperCase()}
        </span>
        <h3>{night.title}</h3>
        <p>{night.text}</p>
      </div>
    </motion.article>
  );
}

export default function Nights({ nights, hoursShort }: { nights: Night[]; hoursShort: string }) {
  if (nights.length === 0) return null;
  const days = [...new Set(nights.map((n) => n.day))].join(" · ");
  return (
    <section id="soirees" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">{days}</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text={COUNT[nights.length - 1] ?? `${nights.length} nuits.`} />
            <br />
            <SplitText text="Mille tentations." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.2}>
            <p className="muted">{hoursShort}. Line-up, guests et dates spéciales annoncés sur nos réseaux.</p>
          </Reveal>
        </div>
        <div className="nights-grid">
          {nights.map((n, i) => (
            <NightCard key={n.id} night={n} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
