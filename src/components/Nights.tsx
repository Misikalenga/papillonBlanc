"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { nights, site } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Butterfly from "./Butterfly";

function TiltCard({ night, index }: { night: (typeof nights)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 150, damping: 15 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);

  return (
    <motion.article
      ref={ref}
      className="night-card"
      style={{
        rotateX: rx,
        rotateY: ry,
        ["--hue" as string]: night.hue,
        ["--gx" as string]: gx,
        ["--gy" as string]: gy,
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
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
      <div className="night-art">
        <Butterfly className="night-bf" id={`n${index}`} speed={1.6 + index * 0.3} />
      </div>
      <div className="night-body">
        <span className="num">
          {night.n} / {night.day.toUpperCase()}
        </span>
        <h3>{night.title}</h3>
        <p>{night.text}</p>
      </div>
    </motion.article>
  );
}

export default function Nights() {
  return (
    <section id="soirees" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Wednesday · Thursday · Friday · Saturday</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Quatre nuits." />
            <br />
            <SplitText text="Une signature." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.2}>
            <p className="muted">{site.hoursShort}. Programme complet et dates spéciales sur nos réseaux.</p>
          </Reveal>
        </div>
        <div className="nights-grid">
          {nights.map((n, i) => (
            <TiltCard key={n.n} night={n} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
