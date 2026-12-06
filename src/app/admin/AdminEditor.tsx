"use client";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Content, GalleryItem, MenuCategory, MenuItem, Night, Slide } from "@/lib/types";
import { DAYS } from "@/lib/types";
import { logout, saveContentAction, uploadImageAction } from "./actions";

type Tab = "events" | "menu" | "photos" | "infos";
const TABS: { id: Tab; label: string }[] = [
  { id: "events", label: "Événements" },
  { id: "menu", label: "La carte" },
  { id: "photos", label: "Photos" },
  { id: "infos", label: "Infos pratiques" },
];

const uid = () => Math.random().toString(36).slice(2, 10);
const DEFAULT_IMG = "/images/bar-lounge-wide.webp";

function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const copy = [...list];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

/* ───────────── Champs réutilisables ───────────── */

function ImageField({ label, value, onChange, wide = false }: { label?: string; value: string; onChange: (v: string) => void; wide?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadImageAction(fd);
    setBusy(false);
    if (res.ok && res.url) onChange(res.url);
    else setError(res.error || "Échec de l'envoi.");
  }

  return (
    <div className={`a-image ${wide ? "wide" : ""}`}>
      {label && <span className="a-label">{label}</span>}
      <button type="button" className="a-image-btn" onClick={() => input.current?.click()} disabled={busy}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={value} alt="" />
        <span className="a-image-overlay">{busy ? "Envoi…" : "Changer la photo"}</span>
      </button>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={onFile} />
      {error && <p className="a-error small">{error}</p>}
    </div>
  );
}

function Text({ label, value, onChange, placeholder, area = false, max }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; area?: boolean; max?: number }) {
  return (
    <label className="a-field">
      <span className="a-label">{label}</span>
      {area ? (
        <textarea value={value} maxLength={max} rows={3} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} maxLength={max} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function RowTools({ i, n, onMove, onRemove, removeLabel = "Supprimer" }: { i: number; n: number; onMove: (d: -1 | 1) => void; onRemove: () => void; removeLabel?: string }) {
  return (
    <div className="a-tools">
      <button type="button" className="a-icon" onClick={() => onMove(-1)} disabled={i === 0} aria-label="Monter">
        ↑
      </button>
      <button type="button" className="a-icon" onClick={() => onMove(1)} disabled={i === n - 1} aria-label="Descendre">
        ↓
      </button>
      <button
        type="button"
        className="a-icon danger"
        onClick={() => {
          if (confirm(`${removeLabel} ?`)) onRemove();
        }}
        aria-label={removeLabel}
      >
        ✕
      </button>
    </div>
  );
}

/* ───────────── Onglets ───────────── */

function EventsTab({ nights, set }: { nights: Night[]; set: (v: Night[]) => void }) {
  const patch = (i: number, p: Partial<Night>) => set(nights.map((n, k) => (k === i ? { ...n, ...p } : n)));
  return (
    <section>
      <header className="a-section-head">
        <div>
          <h2>Événements & soirées</h2>
          <p>Les cartes de la section « Les soirées ». L&apos;ordre ici est l&apos;ordre sur le site.</p>
        </div>
        <button
          type="button"
          className="a-btn"
          onClick={() => set([...nights, { id: uid(), day: "Samedi", title: "Nouvelle soirée", text: "", image: DEFAULT_IMG }])}
        >
          + Ajouter une soirée
        </button>
      </header>
      <div className="a-cards">
        {nights.map((n, i) => (
          <article key={n.id} className="a-card">
            <ImageField value={n.image} onChange={(v) => patch(i, { image: v })} />
            <div className="a-card-body">
              <div className="a-row">
                <label className="a-field">
                  <span className="a-label">Jour</span>
                  <select value={DAYS.includes(n.day) ? n.day : "__custom"} onChange={(e) => patch(i, { day: e.target.value === "__custom" ? "" : e.target.value })}>
                    {DAYS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                    <option value="__custom">Autre (date, « 31 déc. »…)</option>
                  </select>
                </label>
                {!DAYS.includes(n.day) && <Text label="Texte du jour" value={n.day} max={30} placeholder="31 décembre" onChange={(v) => patch(i, { day: v })} />}
              </div>
              <Text label="Nom de la soirée" value={n.title} max={60} onChange={(v) => patch(i, { title: v })} />
              <Text label="Description" value={n.text} max={300} area onChange={(v) => patch(i, { text: v })} />
              <RowTools i={i} n={nights.length} onMove={(d) => set(move(nights, i, d))} onRemove={() => set(nights.filter((_, k) => k !== i))} removeLabel="Supprimer cette soirée" />
            </div>
          </article>
        ))}
        {nights.length === 0 && <p className="a-empty">Aucune soirée. La section sera masquée sur le site.</p>}
      </div>
    </section>
  );
}

function MenuTab({ menu, set }: { menu: MenuCategory[]; set: (v: MenuCategory[]) => void }) {
  const [open, setOpen] = useState(menu[0]?.id ?? "");
  const patchCat = (i: number, p: Partial<MenuCategory>) => set(menu.map((c, k) => (k === i ? { ...c, ...p } : c)));
  const patchItem = (ci: number, ii: number, p: Partial<MenuItem>) =>
    patchCat(ci, { items: menu[ci].items.map((it, k) => (k === ii ? { ...it, ...p } : it)) });

  return (
    <section>
      <header className="a-section-head">
        <div>
          <h2>La carte</h2>
          <p>Chaque catégorie devient un onglet sur le site, avec sa photo.</p>
        </div>
        <button
          type="button"
          className="a-btn"
          onClick={() => {
            const c = { id: uid(), name: "Nouvelle catégorie", image: DEFAULT_IMG, items: [] };
            set([...menu, c]);
            setOpen(c.id);
          }}
        >
          + Ajouter une catégorie
        </button>
      </header>

      {menu.map((c, ci) => (
        <article key={c.id} className={`a-cat ${open === c.id ? "is-open" : ""}`}>
          <button type="button" className="a-cat-head" onClick={() => setOpen(open === c.id ? "" : c.id)}>
            <span>{c.name || "Sans nom"}</span>
            <small>
              {c.items.length} article{c.items.length > 1 ? "s" : ""} {open === c.id ? "▴" : "▾"}
            </small>
          </button>
          {open === c.id && (
            <div className="a-cat-body">
              <div className="a-cat-top">
                <ImageField label="Photo de la catégorie" value={c.image} onChange={(v) => patchCat(ci, { image: v })} />
                <div className="a-grow">
                  <Text label="Nom de la catégorie" value={c.name} max={40} onChange={(v) => patchCat(ci, { name: v })} />
                  <RowTools i={ci} n={menu.length} onMove={(d) => set(move(menu, ci, d))} onRemove={() => set(menu.filter((_, k) => k !== ci))} removeLabel="Supprimer la catégorie et ses articles" />
                </div>
              </div>

              <div className="a-items">
                <div className="a-items-head">
                  <span>Nom</span>
                  <span>Description</span>
                  <span>Prix €</span>
                  <span />
                </div>
                {c.items.map((it, ii) => (
                  <div key={it.id} className="a-item">
                    <input value={it.name} maxLength={80} placeholder="Nom" onChange={(e) => patchItem(ci, ii, { name: e.target.value })} />
                    <input value={it.desc} maxLength={200} placeholder="Ingrédients, format…" onChange={(e) => patchItem(ci, ii, { desc: e.target.value })} />
                    <input value={it.price} maxLength={12} placeholder="12" inputMode="decimal" onChange={(e) => patchItem(ci, ii, { price: e.target.value })} />
                    <RowTools
                      i={ii}
                      n={c.items.length}
                      onMove={(d) => patchCat(ci, { items: move(c.items, ii, d) })}
                      onRemove={() => patchCat(ci, { items: c.items.filter((_, k) => k !== ii) })}
                      removeLabel={`Supprimer « ${it.name || "cet article"} »`}
                    />
                  </div>
                ))}
                <button type="button" className="a-btn a-btn-ghost" onClick={() => patchCat(ci, { items: [...c.items, { id: uid(), name: "", desc: "", price: "" }] })}>
                  + Ajouter un article
                </button>
              </div>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

function SlidesEditor<T extends Slide | GalleryItem>({
  title,
  hint,
  list,
  set,
  make,
  fields,
}: {
  title: string;
  hint: string;
  list: T[];
  set: (v: T[]) => void;
  make: () => T;
  fields: { key: keyof T & string; label: string; max: number }[];
}) {
  return (
    <div className="a-block">
      <header className="a-section-head small">
        <div>
          <h3>{title}</h3>
          <p>{hint}</p>
        </div>
        <button type="button" className="a-btn a-btn-ghost" onClick={() => set([...list, make()])}>
          + Ajouter une photo
        </button>
      </header>
      <div className="a-grid">
        {list.map((s, i) => (
          <div key={i} className="a-tile">
            <ImageField value={s.src} onChange={(v) => set(list.map((x, k) => (k === i ? { ...x, src: v } : x)))} />
            {fields.map((f) => (
              <Text
                key={f.key}
                label={f.label}
                max={f.max}
                value={String(s[f.key] ?? "")}
                onChange={(v) => set(list.map((x, k) => (k === i ? { ...x, [f.key]: v } : x)))}
              />
            ))}
            <RowTools i={i} n={list.length} onMove={(d) => set(move(list, i, d))} onRemove={() => set(list.filter((_, k) => k !== i))} removeLabel="Retirer cette photo" />
          </div>
        ))}
      </div>
    </div>
  );
}

function PhotosTab({ photos, set }: { photos: Content["photos"]; set: (v: Content["photos"]) => void }) {
  const p = (patch: Partial<Content["photos"]>) => set({ ...photos, ...patch });
  return (
    <section>
      <header className="a-section-head">
        <div>
          <h2>Photos du site</h2>
          <p>Cliquez sur une photo pour la remplacer. Les photos d&apos;iPhone sont automatiquement redressées et allégées.</p>
        </div>
      </header>

      <SlidesEditor
        title="Diaporama d'accueil"
        hint="Les grandes photos qui défilent en haut de la page."
        list={photos.heroSlides}
        set={(v) => p({ heroSlides: v })}
        make={() => ({ src: DEFAULT_IMG, caption: "" })}
        fields={[{ key: "caption", label: "Légende", max: 80 }]}
      />

      <div className="a-block">
        <header className="a-section-head small">
          <div>
            <h3>Sections</h3>
            <p>Une photo par emplacement.</p>
          </div>
        </header>
        <div className="a-grid">
          <ImageField label="L'expérience · grande photo" value={photos.experienceMain} onChange={(v) => p({ experienceMain: v })} />
          <ImageField label="L'expérience · petite photo" value={photos.experienceSecondary} onChange={(v) => p({ experienceSecondary: v })} />
          <div>
            <ImageField label="Le lieu · photo interactive" value={photos.venue} onChange={(v) => p({ venue: v })} />
            <label className="a-check">
              <input type="checkbox" checked={photos.venueSpots} onChange={(e) => p({ venueSpots: e.target.checked })} />
              Afficher les points (léopard, cage…)
            </label>
            <p className="a-hint">Décochez si vous changez la photo : les points sont placés pour la photo d&apos;origine.</p>
          </div>
          <ImageField label="Bannière Nuit Blanche" value={photos.nuitBlanche} onChange={(v) => p({ nuitBlanche: v })} />
          <ImageField label="Fond de la réservation" value={photos.reservation} onChange={(v) => p({ reservation: v })} />
        </div>
      </div>

      <SlidesEditor
        title="Galerie"
        hint="Les photos de la section « Ce qui se passe au Papillon… »."
        list={photos.gallery}
        set={(v) => p({ gallery: v })}
        make={() => ({ src: DEFAULT_IMG, title: "", caption: "" })}
        fields={[
          { key: "title", label: "Titre", max: 60 },
          { key: "caption", label: "Légende", max: 80 },
        ]}
      />
    </section>
  );
}

function InfosTab({ info, set }: { info: Content["info"]; set: (v: Content["info"]) => void }) {
  const p = (patch: Partial<Content["info"]>) => set({ ...info, ...patch });
  return (
    <section>
      <header className="a-section-head">
        <div>
          <h2>Infos pratiques</h2>
          <p>Horaires et contacts affichés dans la section « Accès ». Les champs vides sont masqués.</p>
        </div>
      </header>
      <div className="a-block">
        <Text label="Résumé des horaires (accueil & soirées)" value={info.hoursShort} max={120} onChange={(v) => p({ hoursShort: v })} />
        <span className="a-label">Horaires détaillés</span>
        {info.hours.map((h, i) => (
          <div key={i} className="a-hours">
            <input value={h.days} maxLength={60} placeholder="Vendredi – Samedi" onChange={(e) => p({ hours: info.hours.map((x, k) => (k === i ? { ...x, days: e.target.value } : x)) })} />
            <input value={h.time} maxLength={60} placeholder="18 h – 3 h ou Fermé" onChange={(e) => p({ hours: info.hours.map((x, k) => (k === i ? { ...x, time: e.target.value } : x)) })} />
            <RowTools i={i} n={info.hours.length} onMove={(d) => p({ hours: move(info.hours, i, d) })} onRemove={() => p({ hours: info.hours.filter((_, k) => k !== i) })} removeLabel="Supprimer cette ligne" />
          </div>
        ))}
        <button type="button" className="a-btn a-btn-ghost" onClick={() => p({ hours: [...info.hours, { days: "", time: "" }] })}>
          + Ajouter une ligne
        </button>
      </div>
      <div className="a-block a-two">
        <Text label="Téléphone" value={info.phone} max={40} placeholder="+32 …" onChange={(v) => p({ phone: v })} />
        <Text label="E-mail" value={info.email} max={120} placeholder="contact@…" onChange={(v) => p({ email: v })} />
        <Text label="Instagram (lien complet)" value={info.instagram} max={300} placeholder="https://instagram.com/…" onChange={(v) => p({ instagram: v })} />
        <Text label="Facebook (lien complet)" value={info.facebook} max={300} placeholder="https://facebook.com/…" onChange={(v) => p({ facebook: v })} />
      </div>
    </section>
  );
}

/* ───────────── Éditeur principal ───────────── */

export default function AdminEditor({ initial }: { initial: Content }) {
  const [content, setContent] = useState<Content>(initial);
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const [tab, setTab] = useState<Tab>("events");
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = useMemo(() => JSON.stringify(content) !== saved, [content, saved]);

  const save = useCallback(() => {
    startTransition(async () => {
      const res = await saveContentAction(content);
      if (res.ok) {
        const next = { ...content, updatedAt: res.updatedAt };
        setContent(next);
        setSaved(JSON.stringify(next));
        setStatus({ type: "ok", text: "Enregistré ✓ Le site est à jour." });
      } else {
        setStatus({ type: "error", text: res.error || "Erreur." });
      }
    });
  }, [content]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
        if (dirty) save();
      }
    };
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    addEventListener("keydown", onKey);
    addEventListener("beforeunload", onLeave);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("beforeunload", onLeave);
    };
  }, [dirty, save]);

  useEffect(() => {
    if (!status || status.type === "error") return;
    const t = setTimeout(() => setStatus(null), 3500);
    return () => clearTimeout(t);
  }, [status]);

  return (
    <div className="admin">
      <header className="a-top">
        <div className="a-brand">
          Le Papillon Blanc <em>· Admin</em>
        </div>
        <nav className="a-tabs">
          {TABS.map((t) => (
            <button key={t.id} type="button" className={tab === t.id ? "is-active" : ""} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="a-actions">
          <a href="/" target="_blank" className="a-link">
            Voir le site ↗
          </a>
          <form action={logout}>
            <button className="a-link">Déconnexion</button>
          </form>
        </div>
      </header>

      <main className="a-main">
        {tab === "events" && <EventsTab nights={content.nights} set={(v) => setContent({ ...content, nights: v })} />}
        {tab === "menu" && <MenuTab menu={content.menu} set={(v) => setContent({ ...content, menu: v })} />}
        {tab === "photos" && <PhotosTab photos={content.photos} set={(v) => setContent({ ...content, photos: v })} />}
        {tab === "infos" && <InfosTab info={content.info} set={(v) => setContent({ ...content, info: v })} />}
      </main>

      <div className={`a-savebar ${dirty ? "is-dirty" : ""}`}>
        <span className={`a-status ${status?.type ?? ""}`}>
          {status?.text ??
            (dirty
              ? "Modifications non enregistrées"
              : content.updatedAt
                ? `Dernier enregistrement : ${new Date(content.updatedAt).toLocaleString("fr-BE")}`
                : "Contenu par défaut, jamais modifié")}
        </span>
        {dirty && (
          <button
            type="button"
            className="a-btn a-btn-ghost"
            onClick={() => {
              if (confirm("Annuler toutes les modifications non enregistrées ?")) setContent(JSON.parse(saved));
            }}
          >
            Annuler
          </button>
        )}
        <button type="button" className="a-btn a-btn-primary" onClick={save} disabled={!dirty || pending}>
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </div>
  );
}
