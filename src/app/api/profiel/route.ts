// Mijn gegevens. Adres en telefoon staan in .env.local zodat ze niet op GitHub komen.
const gegevens: { [veld: string]: string } = {
  naam: "Otto Hooghe",
  adres: process.env.PROFIEL_ADRES ?? "Wielsbeke",
  email: "ottohooghe@gmail.com",
  telefoon: process.env.PROFIEL_TELEFOON ?? "",
};

// GET: al mijn gegevens ophalen
export async function GET() {
  return new Response(JSON.stringify(gegevens), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// PUT: één veld updaten, bv. /api/profiel?veld=email met body { "waarde": "..." }
export async function PUT(request: Request) {
  const url = new URL(request.url);
  const veld = url.searchParams.get("veld");

  if (!veld) {
    return new Response(
      JSON.stringify({ error: "Geef een veld-parameter mee, bv. ?veld=email" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!(veld in gegevens)) {
    return new Response(
      JSON.stringify({ error: "Dit veld bestaat niet. Kies uit: naam, adres, email, telefoon" }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await request.json();

    if (!body.waarde) {
      return new Response(
        JSON.stringify({ error: "Verplicht veld: waarde" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Update uitvoeren
    gegevens[veld] = body.waarde;

    return new Response(
      JSON.stringify({
        message: veld + " geüpdatet",
        gegevens: gegevens,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Ongeldige JSON body" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
}
