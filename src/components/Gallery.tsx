"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { gallery } from "@/data/site";
import Butterfly from "./Butterfly";

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, []);

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="gallery" ref={ref} aria-label="Ambiance">
      <div className="gallery-sticky">
        <div className="gallery-head container">
          <p className="eyebrow">L&apos;instant Papillon</p>
          <h2 className="h2">
            Votre soirée <span className="italic">prend son envol.</span>
          </h2>
        </div>
        <motion.div className="gallery-track" ref={trackRef} style={{ x }}>
          {gallery.map((g, i) => (
            <figure key={g.title} className="g-card" style={{ ["--hue" as string]: g.hue }}>
              <div className="g-art">
                <Butterfly className="g-bf" id={`g${i}`} speed={2 + i * 0.4} />
              </div>
              <figcaption>
                <span className="num">0{i + 1}</span>
                <strong>{g.title}</strong>
                <em>{g.caption}</em>
              </figcaption>
            </figure>
          ))}
        </motion.div>
        <div className="container">
          <div className="g-progress">
            <motion.span style={{ width: progress }} />
          </div>
        </div>
      </div>
    </section>
  );
}
