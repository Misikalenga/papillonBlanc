"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { guestOptions, requestTypes } from "@/data/site";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Butterfly from "./Butterfly";

type Status = "idle" | "sending" | "done" | "error";

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="chips" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          role="radio"
          aria-checked={value === o}
          className={`chip ${value === o ? "is-active" : ""}`}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function Reservation({ background }: { background: string }) {
  const [guests, setGuests] = useState(guestOptions[0]);
  const [type, setType] = useState(requestTypes[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(form), guests, type };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Une erreur est survenue.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      setStatus("error");
    }
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section id="reservation" className="section resa">
      <div className="resa-bg" aria-hidden="true">
        <Image src={background} alt="" fill sizes="100vw" />
      </div>
      <div className="container split reverse">
        <div>
          <Reveal>
            <p className="eyebrow">Tables · Bottle service · Événements privés</p>
          </Reveal>
          <h2 className="h2">
            <SplitText text="Votre soirée." />
            <br />
            <SplitText text="Vos désirs." delay={0.15} className="italic" />
          </h2>
          <Reveal delay={0.2}>
            <p className="lead">
              Une table pour deux, un anniversaire, un afterwork d&apos;équipe ou l&apos;espace rien que
              pour vous : dites-nous tout, on revient vers vous rapidement pour confirmer.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="form-card">
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                className="form-done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className="done-bf"><Butterfly size={110} speed={2.5} /></span>
                <h3>Merci !</h3>
                <p>Votre demande s&apos;est envolée. Nous vous recontactons très vite pour confirmer.</p>
                <button className="btn btn-ghost" onClick={() => setStatus("idle")}>
                  Nouvelle demande
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }}>
                <div className="field-row">
                  <label className="field">
                    <span>Nom *</span>
                    <input name="name" required minLength={2} autoComplete="name" placeholder="Votre nom" />
                  </label>
                  <label className="field">
                    <span>E-mail *</span>
                    <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.be" />
                  </label>
                </div>
                <div className="field-row">
                  <label className="field">
                    <span>Téléphone</span>
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+32 …" />
                  </label>
                  <label className="field">
                    <span>Date souhaitée</span>
                    <input name="date" type="date" min={today} />
                  </label>
                </div>
                <div className="field">
                  <span>Nombre de personnes</span>
                  <Chips name="Nombre de personnes" options={guestOptions} value={guests} onChange={setGuests} />
                </div>
                <div className="field">
                  <span>Type de demande</span>
                  <Chips name="Type de demande" options={requestTypes} value={type} onChange={setType} />
                </div>
                <label className="field">
                  <span>Détails (optionnel)</span>
                  <textarea name="details" rows={3} placeholder="Heure d'arrivée, occasion, envies particulières…" />
                </label>
                <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {status === "error" && <p className="form-error">{error}</p>}
                <button className="btn btn-primary full" disabled={status === "sending"}>
                  {status === "sending" ? "Envoi…" : "Envoyer ma demande"} <span>↗</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
