"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { pillars, site } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Butterfly from "./Butterfly";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section id="experience" className="section">
      <div className="container split" ref={ref}>
        <div>
          <Reveal>
            <p className="eyebrow">Welcome to Le Papillon Blanc</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Le Carré." />
            <br />
            <SplitText text="Les bulles." delay={0.1} />
            <br />
            <SplitText text="La nuit." delay={0.2} className="italic" />
          </h2>
          <Reveal delay={0.2}>
            <p className="lead">
              Rue des Célestines, à deux pas de l&apos;agitation du Carré, une porte s&apos;ouvre sur un
              écrin tout en douceur. Le Papillon Blanc, c&apos;est l&apos;adresse pour ralentir, trinquer et
              laisser la soirée prendre son envol.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="muted">
              Cocktails signature, champagne, musique choisie avec soin et un accueil qui fait la
              différence. Pour un verre à deux, un afterwork entre collègues ou une nuit qui
              s&apos;étire.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <a href="#contact" className="link-arrow">
              Trouver le Papillon <span>↗</span>
            </a>
          </Reveal>
        </div>

        <motion.div className="exp-visual" style={{ y }}>
          <motion.div className="exp-frame" style={{ rotate }}>
            <div className="exp-glow" />
            <Butterfly className="exp-bf" id="exp" speed={2.8} />
            <div className="exp-caption">
              <span>{site.address.street}</span>
              <span>{site.address.area}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="container pillars">
        {pillars.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.12} className="pillar">
            <span className="num">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
