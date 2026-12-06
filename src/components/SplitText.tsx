"use client";
import { motion } from "framer-motion";

/** Révèle un texte mot par mot (le déclencheur est sur le parent, visible, pas sur les mots masqués). */
export default function SplitText({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
      style={{ display: "inline-block" }}
    >
      {words.map((w, i) => (
        <span key={i} className="split-mask" aria-hidden="true">
          <motion.span
            className="split-word"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
