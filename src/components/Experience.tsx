"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { pillars } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Badge from "./Badge";

export default function Experience({ main, secondary }: { main: string; secondary: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBig = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [160, -140]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section id="experience" className="section">
      <div className="container split" ref={ref}>
        <div>
          <Reveal>
            <p className="eyebrow">Welcome to Le Papillon Blanc</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Velours." />
            <br />
            <SplitText text="Cocktails." delay={0.1} />
            <br />
            <SplitText text="Désir de nuit." delay={0.2} className="italic" />
          </h2>
          <Reveal delay={0.2}>
            <p className="lead">
              Rue des Célestines, au cœur du Carré, une porte s&apos;ouvre sur un écrin rouge et or.
              Lumière basse, musique qui monte doucement, verres qui s&apos;entrechoquent :
              ici, la nuit se savoure lentement… puis s&apos;emballe.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="muted">
              Un verre à deux, un afterwork qui déborde, un anniversaire au champagne ou une nuit
              entière sur la piste : le Papillon Blanc se transforme avec vous.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <a href="#contact" className="link-arrow">
              Trouver le Papillon <span>↗</span>
            </a>
          </Reveal>
        </div>

        <div className="collage">
          <motion.div className="collage-big" style={{ y: yBig }}>
            <motion.div className="img-wrap" style={{ scale: scaleImg }}>
              <Image src={main} alt="Le salon du Papillon Blanc : banquettes en velours rouge et néons" fill sizes="(max-width: 860px) 90vw, 40vw" />
            </motion.div>
          </motion.div>
          <motion.div className="collage-small" style={{ y: ySmall }}>
            <Image src={secondary} alt="Le comptoir du Papillon Blanc, verres suspendus et ampoules dorées" fill sizes="(max-width: 860px) 50vw, 20vw" />
          </motion.div>
          <Badge text="Le Papillon Blanc ✦ Lounge bar ✦ Liège ✦ " className="collage-badge" />
        </div>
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
