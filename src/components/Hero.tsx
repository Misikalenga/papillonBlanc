"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/site";
import type { Slide } from "@/lib/types";
import Bokeh from "./Bokeh";
import SplitText from "./SplitText";
import Butterfly from "./Butterfly";

const DURATION = 6000;

export default function Hero({ slides, hoursShort }: { slides: Slide[]; hoursShort: string }) {
  const heroSlides = slides.length ? slides : [{ src: "/images/bar-lounge-wide.webp", caption: "" }];
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    if (heroSlides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), DURATION);
    return () => clearInterval(t);
  }, [heroSlides.length]);

  return (
    <section id="accueil" className="hero" ref={ref}>
      <motion.div className="hero-media" style={{ y: yImg }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="hero-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <Image
              src={heroSlides[index % heroSlides.length].src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="kenburns"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="hero-overlay" aria-hidden="true" />
      <div className="beams" aria-hidden="true">
        <span className="beam beam-1" />
        <span className="beam beam-2" />
      </div>
      <Bokeh />
      <div className="grain" aria-hidden="true" />

      <motion.div className="hero-content" style={{ y: yText, opacity: fade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.6, delay: 0.2 }}
        >
          Lounge bar · Cocktails · Nuits · Liège
        </motion.p>
        <h1 className="hero-title">
          <SplitText text="Le Papillon" delay={0.35} />
          <br />
          <span className="hero-title-line2">
            <SplitText text="Blanc" delay={0.55} className="italic" />
            <motion.span
              className="hero-bf"
              initial={{ opacity: 0, x: -30, y: 20, rotate: -20 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -12 }}
              transition={{ duration: 1.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Butterfly size={130} speed={5} />
            </motion.span>
          </span>
        </h1>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <em>{site.tagline}</em> Cocktails d&apos;auteur, champagne et DJ sets dans un écrin de velours, au
          cœur du Carré.
        </motion.p>
        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <a href="#soirees" className="btn btn-primary">
            Découvrir les soirées <span>↗</span>
          </a>
          <a href="#reservation" className="btn btn-ghost">
            Réserver une table
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-slides-ui"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            className="hero-caption"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            0{index + 1} — {heroSlides[index % heroSlides.length].caption}
          </motion.span>
        </AnimatePresence>
        <div className="hero-bars">
          {heroSlides.map((s, i) => (
            <button key={i} aria-label={`Image ${i + 1}`} onClick={() => setIndex(i)} className="hero-bar">
              {i === index && <span key={index} className="hero-bar-fill" style={{ animationDuration: `${DURATION}ms` }} />}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="hero-meta">
        <span>{site.address.street}</span>
        <span>{hoursShort}</span>
      </div>
    </section>
  );
}
