import { promises as fs } from "fs";
import path from "path";
import { UPLOAD_DIR } from "@/lib/content";

// .webp (actuel) ou .jpg (anciens envois)
const NAME_RE = /^[a-f0-9-]{36}\.(webp|jpg)$/;

/** Sert les photos envoyées depuis l'admin (stockées hors de /public). */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!NAME_RE.test(file)) return new Response("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(UPLOAD_DIR, file));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": file.endsWith(".webp") ? "image/webp" : "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
