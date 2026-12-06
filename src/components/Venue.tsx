"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { venueSpots } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

/** Grande photo réelle du lieu avec points interactifs. */
export default function Venue({ image, showSpots }: { image: string; showSpots: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(18% 14% 18% 14% round 32px)", "inset(0% 0% 0% 0% round 20px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section id="lieu" className="section venue">
      <div className="container">
        <div className="venue-head">
          <div>
            <Reveal>
              <p className="eyebrow">Le lieu · Rue des Célestines 6</p>
            </Reveal>
            <h2 className="h2">
              <SplitText text="Entrez," />
              <br />
              <SplitText text="installez-vous." delay={0.15} className="italic" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="muted">
              Banquettes en velours rouge, néons, laser et notre léopard doré : voici le Papillon Blanc,
              tel que vous le découvrirez.{showSpots && " Survolez les points pour la visite."}
            </p>
          </Reveal>
        </div>

        <motion.div className="venue-frame" ref={ref} style={{ clipPath: clip }}>
          <motion.div className="venue-img" style={{ scale }}>
            <Image
              src={image}
              alt="Le salon du Papillon Blanc : banquettes en velours rouge, néons et léopard doré"
              fill
              sizes="(max-width: 1240px) 100vw, 1180px"
            />
          </motion.div>
          <div className="venue-shade" />

          {showSpots && venueSpots.map((s, i) => (
            <button
              key={s.title}
              className={`spot ${active === i ? "is-active" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === i ? null : i)}
              aria-label={s.title}
            >
              <span className="spot-dot" />
              <AnimatePresence>
                {active === i && (
                  <motion.span
                    className={`spot-tip ${s.x > 60 ? "left" : ""}`}
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                  >
                    <strong>{s.title}</strong>
                    <em>{s.text}</em>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}

          <span className="venue-tag">✦ Photos réelles du bar</span>
        </motion.div>
      </div>
    </section>
  );
}
