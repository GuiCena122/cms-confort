import { NextResponse } from "next/server";

const ALLOWED_SERVICES = ["menage", "airbnb", "hotelier", "repassage"];
const ALLOWED_FREQUENCES = ["Ponctuelle", "Hebdomadaire", "Bi-mensuelle", "Mensuelle"];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam — bots fill the hidden field
    if (body.website) {
      return NextResponse.json({ ok: true, message: "Reçu" });
    }

    // Validation
    const errors: string[] = [];

    if (!body.service || !ALLOWED_SERVICES.includes(body.service)) {
      errors.push("Service invalide");
    }
    if (!body.adresse || String(body.adresse).trim().length < 5) {
      errors.push("Adresse invalide");
    }
    if (!body.date || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
      errors.push("Date invalide");
    }
    if (!body.heure || !/^\d{2}:\d{2}$/.test(body.heure)) {
      errors.push("Heure invalide");
    }
    if (!body.frequence || !ALLOWED_FREQUENCES.includes(body.frequence)) {
      errors.push("Fréquence invalide");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { ok: false, error: errors.join(", ") },
        { status: 400 }
      );
    }

    // Log da reserva — visível em Vercel → Logs
    console.log("[RESERVATION]", JSON.stringify({
      timestamp: new Date().toISOString(),
      service: body.service,
      adresse: String(body.adresse).trim(),
      date: body.date,
      heure: body.heure,
      frequence: body.frequence,
      instructions: body.instructions ? String(body.instructions).trim().slice(0, 500) : "",
    }));

    return NextResponse.json({
      ok: true,
      message: "Réservation reçue. Nous vous répondrons sous 24h.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
