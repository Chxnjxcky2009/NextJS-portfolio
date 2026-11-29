import { NextResponse } from "next/server";
import { profiel } from "@/data/profiel";

// Portfolio-oefening H4: GET geeft al mijn gegevens terug
// Test: http://localhost:3000/api/profiel
export async function GET() {
  return NextResponse.json({
    naam: profiel.naam,
    adres: profiel.adres,
    email: profiel.email,
    telefoon: profiel.telefoon,
  });
}
