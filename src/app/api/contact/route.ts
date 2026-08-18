import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam — bots fill the hidden field
    if (body.website) {
      return NextResponse.json({ ok: true, message: "Reçu" });
    }

    // Validation
    const errors: string[] = [];

    if (!body.name || String(body.name).trim().length < 2) {
      errors.push("Nom invalide");
    }
    if (!body.message || String(body.message).trim().length < 5) {
      errors.push("Message invalide");
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { ok: false, error: errors.join(", ") },
        { status: 400 }
      );
    }

    // Log da mensagem — visível em Vercel → Logs
    console.log("[CONTACT]", JSON.stringify({
      timestamp: new Date().toISOString(),
      name: String(body.name).trim(),
      message: String(body.message).trim().slice(0, 1000),
    }));

    return NextResponse.json({
      ok: true,
      message: "Message reçu. Nous vous répondrons rapidement.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
