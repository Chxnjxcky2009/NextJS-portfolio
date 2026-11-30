import { profiel } from "@/data/profiel";

// Mijn gegevens voor de API, bewaard in het geheugen van de server (net als de games-mockdata in de cursus).
// Na een herstart van de server staan de startwaarden er terug.
// Adres en telefoon komen uit .env.local, zodat ze niet in de publieke GitHub-repo staan.

export type Gegevens = {
  naam: string;
  adres: string;
  email: string;
  telefoon: string;
};

// De velden die je via PUT mag aanpassen
export const VELDEN = ["naam", "adres", "email", "telefoon"] as const;
export type Veld = (typeof VELDEN)[number];

// globalThis zorgt dat alle API-routes hetzelfde object delen, ook als Next.js de code herlaadt.
const g = globalThis as unknown as { __gegevens?: Gegevens };

export const gegevens: Gegevens = (g.__gegevens ??= {
  naam: profiel.naam,
  adres: process.env.PROFIEL_ADRES ?? profiel.gemeente,
  email: profiel.email,
  telefoon: process.env.PROFIEL_TELEFOON ?? "Niet ingesteld",
});

export function isVeld(waarde: string): waarde is Veld {
  return (VELDEN as readonly string[]).includes(waarde);
}

// Controle per veld. Geeft een foutmelding terug, of null als alles goed is.
export function valideer(veld: Veld, waarde: string): string | null {
  if (waarde.length < 2) return `${veld} moet minstens 2 tekens bevatten`;
  if (waarde.length > 100) return `${veld} mag maximaal 100 tekens bevatten`;
  if (veld === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waarde)) {
    return "Ongeldig e-mailadres";
  }
  if (veld === "telefoon" && !/^\+?[0-9 ()/.-]{8,20}$/.test(waarde)) {
    return "Ongeldig telefoonnummer (enkel cijfers, spaties en + toegestaan)";
  }
  return null;
}
