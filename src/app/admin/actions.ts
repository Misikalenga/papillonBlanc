"use server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { saveContent, UPLOAD_DIR } from "@/lib/content";
import { checkPassword, createSession, deleteSession, isAdmin } from "@/lib/session";

export type LoginState = { error?: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) {
    return { error: "Admin non configuré : définissez ADMIN_PASSWORD et SESSION_SECRET dans .env.local." };
  }
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // ralentit les essais en rafale
    return { error: "Mot de passe incorrect." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

export async function saveContentAction(content: unknown): Promise<{ ok: boolean; error?: string; updatedAt?: string }> {
  if (!(await isAdmin())) return { ok: false, error: "Session expirée, reconnectez-vous." };
  try {
    const saved = await saveContent(content);
    revalidatePath("/");
    return { ok: true, updatedAt: saved.updatedAt };
  } catch (e) {
    console.error("[admin] save failed", e);
    return { ok: false, error: "Impossible d'enregistrer." };
  }
}

const MAX_UPLOAD = 15 * 1024 * 1024;

export async function uploadImageAction(formData: FormData): Promise<{ ok: boolean; url?: string; error?: string }> {
  if (!(await isAdmin())) return { ok: false, error: "Session expirée, reconnectez-vous." };
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { ok: false, error: "Aucun fichier reçu." };
  if (file.size > MAX_UPLOAD) return { ok: false, error: "Image trop lourde (15 Mo max)." };

  try {
    const input = Buffer.from(await file.arrayBuffer());
    // rotate() applique l'orientation EXIF (photos iPhone) puis les métadonnées sont retirées.
    const output = await sharp(input, { failOn: "error" })
      .rotate()
      .resize({ width: 2200, height: 2200, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const name = `${randomUUID()}.jpg`;
    await fs.writeFile(path.join(UPLOAD_DIR, name), output);
    return { ok: true, url: `/media/${name}` };
  } catch (e) {
    console.error("[admin] upload failed", e);
    return { ok: false, error: "Format non reconnu. Utilisez une photo JPEG, PNG ou WebP." };
  }
}
