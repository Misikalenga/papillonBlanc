import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/token";

/** Vérification rapide : sans session valide, /admin redirige vers la connexion.
 *  (Chaque action d'écriture revérifie la session côté serveur.) */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ok = await verifyToken(request.cookies.get(SESSION_COOKIE)?.value);
  // Déjà connecté : la page de connexion renvoie directement vers l'admin.
  if (pathname.startsWith("/admin/login")) {
    return ok ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (!ok) return NextResponse.redirect(new URL("/admin/login", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
