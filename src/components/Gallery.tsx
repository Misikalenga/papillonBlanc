"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { GalleryItem } from "@/lib/types";

export default function Gallery({ items: gallery }: { items: GalleryItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth + 48));
    };
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [gallery.length]);

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="gallery" ref={ref} aria-label="Galerie">
      <div className="gallery-sticky">
        <div className="gallery-head container">
          <p className="eyebrow">L&apos;instant Papillon</p>
          <h2 className="h2">
            Ce qui se passe <span className="italic">au Papillon…</span>
          </h2>
        </div>
        <motion.div className="gallery-track" ref={trackRef} style={{ x }}>
          {gallery.map((g, i) => (
            <figure key={i} className={`g-card ${i % 2 ? "is-low" : ""}`}>
              <div className="g-art">
                <Image src={g.src} alt={g.title} fill sizes="(max-width: 860px) 75vw, 34vw" />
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
