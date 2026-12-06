"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "./SplitText";
import Reveal from "./Reveal";
import Butterfly from "./Butterfly";

/** Grande bannière parallax pour la soirée signature. */
export default function NuitBlanche({ image }: { image: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(12% 8% round 28px)", "inset(0% 0% round 0px)"]);

  return (
    <motion.section className="nb" ref={ref} style={{ clipPath: clip }} aria-label="La Nuit Blanche">
      <motion.div className="nb-media" style={{ y }}>
        <Image src={image} alt="Soirée Nuit Blanche" fill sizes="100vw" />
      </motion.div>
      <div className="nb-shade" />
      <div className="sparkles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.6}s` }}>
            ✦
          </span>
        ))}
      </div>
      <div className="container nb-content">
        <Reveal>
          <p className="eyebrow">Chaque samedi · La soirée signature</p>
        </Reveal>
        <h2 className="nb-title">
          <SplitText text="Nuit" />
          <br />
          <SplitText text="Blanche." delay={0.15} className="italic" />
        </h2>
        <Reveal delay={0.2}>
          <p className="lead">
            Dress code : une touche de blanc. Champagne qui coule, DJ jusqu&apos;au bout de la nuit et
            ce petit frisson qu&apos;on vient chercher chaque week-end.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <a href="#reservation" className="btn btn-primary">
            Réserver ma table <span>↗</span>
          </a>
        </Reveal>
        <div className="nb-bf">
          <Butterfly size={70} speed={4.5} delay={0.8} />
        </div>
      </div>
    </motion.section>
  );
}
