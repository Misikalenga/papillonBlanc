"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menu } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

const tabs = Object.keys(menu);

export default function Menu() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section id="carte" className="section">
      <div className="container narrow">
        <div className="section-head center">
          <Reveal>
            <p className="eyebrow">La carte · Cocktails · Bulles</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Chaque verre," />
            <br />
            <SplitText text="une métamorphose." delay={0.15} className="italic" />
          </h2>
        </div>

        <Reveal delay={0.1}>
          <div className="tabs" role="tablist">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={active === t}
                className={`tab ${active === t ? "is-active" : ""}`}
                onClick={() => setActive(t)}
              >
                {active === t && (
                  <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="tab-label">{t}</span>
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
              {menu[active].map((item, i) => (
                <motion.li
                  key={item.name + i}
                  className="menu-item"
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <div className="menu-row">
                    <h3>{item.name}</h3>
                    <span className="dots" />
                    <span className="price">{item.price} €</span>
                  </div>
                  <p>{item.desc}</p>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
        <p className="menu-note">Prix indicatifs TVA comprise · L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération.</p>
      </div>
    </section>
  );
}
