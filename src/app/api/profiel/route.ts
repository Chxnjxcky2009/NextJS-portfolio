import { NextResponse } from "next/server";
import { profiel } from "@/data/profiel";

// Portfolio-oefening H4: GET geeft al mijn gegevens terug
// Test: http://localhost:3000/api/profiel
// Adres en telefoon komen uit .env.local, zodat ze niet in de publieke GitHub-repo staan.
export async function GET() {
  return NextResponse.json({
    naam: profiel.naam,
    adres: process.env.PROFIEL_ADRES ?? profiel.gemeente,
    email: profiel.email,
    telefoon: process.env.PROFIEL_TELEFOON ?? "Niet ingesteld (zie .env.local)",
  });
}
