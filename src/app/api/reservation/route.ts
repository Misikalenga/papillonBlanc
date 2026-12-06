import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  guests?: string;
  type?: string;
  details?: string;
  website?: string; // honeypot anti-spam
};

export async function POST(req: Request) {
  let data: Payload;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot : les robots remplissent ce champ caché
  if (data.website) return NextResponse.json({ ok: true });

  const name = data.name?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Merci d'indiquer votre nom." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Adresse e-mail invalide." }, { status: 422 });
  }

  // TODO : brancher un envoi d'e-mail (Resend, Nodemailer…) ou une base de données.
  console.log("[réservation]", {
    name,
    email,
    phone: data.phone,
    date: data.date,
    guests: data.guests,
    type: data.type,
    details: data.details?.slice(0, 2000),
  });

  return NextResponse.json({ ok: true });
}
