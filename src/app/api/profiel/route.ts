import { NextResponse } from "next/server";
import { gegevens, isVeld, valideer, VELDEN } from "@/lib/profielStore";

// ---------------------------------------------------------------
// GET /api/profiel            -> al mijn gegevens (naam, adres, email, telefoon)
// GET /api/profiel?veld=email -> enkel dat ene veld
// ---------------------------------------------------------------
export async function GET(request: Request) {
  const url = new URL(request.url);
  const veld = url.searchParams.get("veld");

  // Geen parameter: alles teruggeven
  if (!veld) {
    return NextResponse.json(gegevens, { status: 200 });
  }

  if (!isVeld(veld)) {
    return NextResponse.json(
      { error: `Onbekend veld '${veld}'. Kies uit: ${VELDEN.join(", ")}` },
      { status: 400 }
    );
  }

  return NextResponse.json({ [veld]: gegevens[veld] }, { status: 200 });
}

// ---------------------------------------------------------------
// PUT /api/profiel?veld=email
// Body (JSON): { "waarde": "nieuw@voorbeeld.be" }
// -> de parameter 'veld' bepaalt WELK veld, de body bevat de NIEUWE waarde
// ---------------------------------------------------------------
export async function PUT(request: Request) {
  const url = new URL(request.url);
  const veld = url.searchParams.get("veld");

  // 1. Parameter controleren
  if (!veld) {
    return NextResponse.json(
      { error: "Geef een veld-parameter mee, bv. ?veld=email" },
      { status: 400 }
    );
  }

  if (!isVeld(veld)) {
    return NextResponse.json(
      { error: `Onbekend veld '${veld}'. Kies uit: ${VELDEN.join(", ")}` },
      { status: 400 }
    );
  }

  try {
    // 2. Body uitlezen
    const body = await request.json();
    const waarde = typeof body.waarde === "string" ? body.waarde.trim() : "";

    if (!waarde) {
      return NextResponse.json(
        { error: 'Verplicht veld in de body: "waarde" (tekst)' },
        { status: 400 }
      );
    }

    // 3. Waarde valideren (server-side validatie)
    const fout = valideer(veld, waarde);
    if (fout) {
      return NextResponse.json({ error: fout }, { status: 400 });
    }

    // 4. Update uitvoeren
    const oud = gegevens[veld];
    gegevens[veld] = waarde;

    return NextResponse.json(
      {
        message: `${veld} geüpdatet`,
        veld,
        oud,
        nieuw: waarde,
        gegevens,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: "Ongeldige JSON body" }, { status: 400 });
  }
}
