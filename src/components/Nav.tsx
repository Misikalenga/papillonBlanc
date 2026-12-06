"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { nav, site } from "@/data/site";
import Butterfly from "./Butterfly";

const EASE = [0.76, 0, 0.24, 1] as const;

// Animations uniquement sur transform / opacity (GPU) : pas de saccade.
const bg: Variants = {
  closed: { scaleY: 0, transition: { duration: 0.5, ease: EASE, delay: 0.15 } },
  open: { scaleY: 1, transition: { duration: 0.55, ease: EASE } },
};
const list: Variants = {
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  open: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } },
};
const item: Variants = {
  closed: { opacity: 0, y: 24, transition: { duration: 0.2 } },
  open: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const links = [...nav, { href: "#reservation", label: "Réserver" }];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  // Bloque le défilement via Lenis (pas de overflow sur body = pas de saut de page)
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      if (!lenis) document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => innerWidth > 860 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [open]);

  function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    // On laisse le menu commencer à se fermer, puis défilement doux vers la section.
    setTimeout(() => {
      const lenis = window.__lenis;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(href, { offset: -70, duration: 1.2 });
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }, 250);
  }

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <div className="nav-inner">
          <a href="#accueil" className="logo" aria-label={site.name} onClick={(e) => open && go(e, "#accueil")}>
            <Butterfly size={34} speed={5} />
            <span>
              <em>Le</em> Papillon Blanc
            </span>
          </a>
          <nav className="nav-links" aria-label="Navigation principale">
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#reservation" className="pill">
              ✦ Réserver
            </a>
          </nav>
          <button
            className={`burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile-menu" initial="closed" animate="open" exit="closed" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div className="mm-bg" variants={bg} />
            <motion.nav className="mm-links" variants={list}>
              {links.map((l, i) => (
                <motion.a key={l.href} href={l.href} variants={item} onClick={(e) => go(e, l.href)}>
                  <small>0{i + 1}</small>
                  {l.label}
                </motion.a>
              ))}
              <motion.p className="mobile-meta" variants={item}>
                {site.address.street} · {site.address.city}
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
