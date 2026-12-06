"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { MenuCategory } from "@/lib/types";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

export default function Menu({ categories }: { categories: MenuCategory[] }) {
  const [activeId, setActive] = useState(categories[0]?.id);
  if (categories.length === 0) return null;
  const current = categories.find((c) => c.id === activeId) ?? categories[0];
  const active = current.id;

  return (
    <section id="carte" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">La carte · Cocktails · Bulles</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Une gorgée," />
            <br />
            <SplitText text="et tout s'allume." delay={0.15} className="italic" />
          </h2>
        </div>

        <div className="menu-grid">
          <Reveal className="menu-visual">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active}
                className="menu-img"
                initial={{ opacity: 0, scale: 1.12, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                <Image src={current.image} alt={current.name} fill sizes="(max-width: 860px) 90vw, 40vw" />
              </motion.div>
            </AnimatePresence>
            <span className="menu-visual-label">{current.name}</span>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <div className="tabs" role="tablist">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active === c.id}
                    className={`tab ${active === c.id ? "is-active" : ""}`}
                    onClick={() => setActive(c.id)}
                  >
                    {active === c.id && (
                      <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="tab-label">{c.name}</span>
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="menu-list" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.ul
                  key={active}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.06 } },
                    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
                  }}
                >
                  {current.items.map((item, i) => (
                    <motion.li
                      key={item.id}
                      className="menu-item"
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      <div className="menu-row">
                        <h3>{item.name}</h3>
                        <span className="dots" />
                        {item.price && <span className="price">{item.price} €</span>}
                      </div>
                      <p>{item.desc}</p>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
            <p className="menu-note">Prix indicatifs TVA comprise · L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
