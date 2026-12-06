import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { defaultContent } from "@/data/defaults";
import type { Content } from "./types";

export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");

export async function getContent(): Promise<Content> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    return sanitizeContent(JSON.parse(raw));
  } catch {
    return defaultContent;
  }
}

export async function saveContent(input: unknown): Promise<Content> {
  const content = { ...sanitizeContent(input), updatedAt: new Date().toISOString() };
  await fs.mkdir(DATA_DIR, { recursive: true });
  // Sauvegarde de la version précédente, puis écriture atomique.
  try {
    await fs.copyFile(CONTENT_FILE, path.join(DATA_DIR, "content.backup.json"));
  } catch {}
  const tmp = `${CONTENT_FILE}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(content, null, 2), "utf8");
  await fs.rename(tmp, CONTENT_FILE);
  return content;
}

// ───── Validation : on ne garde que des champs connus, de taille raisonnable ─────

const IMG_RE = /^\/(images|media)\/[A-Za-z0-9._-]+$/;

function str(v: unknown, max = 300): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}
function img(v: unknown, fallback: string): string {
  return typeof v === "string" && IMG_RE.test(v) ? v : fallback;
}
function id(v: unknown): string {
  return typeof v === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(v) ? v : randomUUID().slice(0, 8);
}
function arr(v: unknown, max: number): unknown[] {
  return Array.isArray(v) ? v.slice(0, max) : [];
}
function obj(v: unknown): Record<string, unknown> {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}
function url(v: unknown): string {
  const s = str(v, 300).trim();
  return s === "" || /^https:\/\//.test(s) ? s : "";
}

export function sanitizeContent(input: unknown): Content {
  const d = defaultContent;
  const root = obj(input);
  const info = obj(root.info);
  const photos = obj(root.photos);
  const fb = "/images/bar-lounge-wide.webp";

  return {
    info: {
      hoursShort: "hoursShort" in info ? str(info.hoursShort, 120) : d.info.hoursShort,
      hours: Array.isArray(info.hours)
        ? arr(info.hours, 10).map((h) => ({ days: str(obj(h).days, 60), time: str(obj(h).time, 60) }))
        : d.info.hours,
      phone: str(info.phone, 40),
      email: str(info.email, 120),
      instagram: url(info.instagram),
      facebook: url(info.facebook),
    },
    photos: {
      heroSlides: Array.isArray(photos.heroSlides)
        ? arr(photos.heroSlides, 8).map((s) => ({ src: img(obj(s).src, fb), caption: str(obj(s).caption, 80) }))
        : d.photos.heroSlides,
      experienceMain: img(photos.experienceMain, d.photos.experienceMain),
      experienceSecondary: img(photos.experienceSecondary, d.photos.experienceSecondary),
      venue: img(photos.venue, d.photos.venue),
      venueSpots: typeof photos.venueSpots === "boolean" ? photos.venueSpots : d.photos.venueSpots,
      nuitBlanche: img(photos.nuitBlanche, d.photos.nuitBlanche),
      reservation: img(photos.reservation, d.photos.reservation),
      gallery: Array.isArray(photos.gallery)
        ? arr(photos.gallery, 20).map((g) => ({
            src: img(obj(g).src, fb),
            title: str(obj(g).title, 60),
            caption: str(obj(g).caption, 80),
          }))
        : d.photos.gallery,
    },
    nights: Array.isArray(root.nights)
      ? arr(root.nights, 12).map((n) => {
          const o = obj(n);
          return { id: id(o.id), day: str(o.day, 30), title: str(o.title, 60), text: str(o.text, 300), image: img(o.image, fb) };
        })
      : d.nights,
    menu: Array.isArray(root.menu)
      ? arr(root.menu, 12).map((c) => {
          const o = obj(c);
          return {
            id: id(o.id),
            name: str(o.name, 40),
            image: img(o.image, fb),
            items: arr(o.items, 60).map((i) => {
              const it = obj(i);
              return { id: id(it.id), name: str(it.name, 80), desc: str(it.desc, 200), price: str(it.price, 12) };
            }),
          };
        })
      : d.menu,
    updatedAt: str(root.updatedAt, 40) || undefined,
  };
}
