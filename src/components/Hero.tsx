"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import Butterfly from "./Butterfly";
import Particles from "./Particles";
import SplitText from "./SplitText";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBf = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const scaleBf = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="accueil" className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grain" />
      </div>
      <Particles />

      <div className="drifters" aria-hidden="true">
        <Butterfly className="drift d1" id="d1" speed={0.9} />
        <Butterfly className="drift d2" id="d2" speed={1.1} />
        <Butterfly className="drift d3" id="d3" speed={0.8} />
      </div>

      <motion.div className="hero-bf-wrap" style={{ y: yBf, scale: scaleBf, opacity: fade }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Butterfly className="hero-bf" id="hero" speed={2.2} />
        </motion.div>
      </motion.div>

      <motion.div className="hero-content" style={{ y: yText, opacity: fade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.28em" }}
          transition={{ duration: 1.6, delay: 0.2 }}
        >
          Lounge bar · Le Carré · Liège
        </motion.p>
        <h1 className="hero-title">
          <SplitText text="Le Papillon" delay={0.4} />
          <br />
          <SplitText text="Blanc." delay={0.6} className="italic" />
        </h1>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          {site.tagline} Cocktails d&apos;auteur, bulles et nuits feutrées au cœur de Liège.
        </motion.p>
        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <a href="#carte" className="btn btn-primary">
            Découvrir la carte <span>↗</span>
          </a>
          <a href="#reservation" className="btn btn-ghost">
            Réserver une table
          </a>
        </motion.div>
        <motion.p
          className="hero-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          Cocktails · Lounge · Music <i>—</i> {site.address.street}, {site.address.city}
        </motion.p>
      </motion.div>

      <a href="#experience" className="scroll-hint" aria-label="Défiler vers le bas">
        <span />
      </a>
    </section>
  );
}
