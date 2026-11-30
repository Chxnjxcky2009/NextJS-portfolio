# Uitleg voor het examen (7/12/2026)

Presentatie: 5–10 minuten demo, daarna ± 5 minuten vragen.

## Opstarten vóór het examen

```powershell
cd C:\Users\ottoh\NextJS-Portfolio\portfolio
npm.cmd run dev
```

Open http://localhost:3000 en Postman. Importeer in Postman het bestand
`postman/Portfolio-API.postman_collection.json` (Import → bestand kiezen).

## Demoscript

1. **Deel 1 – WebApp**: overloop Home → Over mij → Projecten → Skills → Ervaring → Contact.
   - Toon bij Projecten: *wat*, *technologieën* (de labels) en *mijn bijdrage*.
   - Toon het gsm-menu door het venster smal te maken (hamburger-knop).
2. **Deel 2 – API in Postman**:
   1. `GET /api/profiel` → naam, adres, email, telefoon.
   2. `PUT /api/profiel?veld=telefoon` met body `{ "waarde": "+32 470 12 34 56" }`.
      In Postman: tab **Params** → key `veld`, value `telefoon`; tab **Body** → raw → JSON.
   3. Opnieuw `GET` → de telefoon is aangepast. Herlaad ook de Contact-pagina: die haalt zijn gegevens uit dezelfde API.
   4. Toon een fout: `?veld=leeftijd` of een ongeldig e-mailadres → status **400**.
3. **Deel 3 – Auth**:
   1. Klik op **🔒 Secret** zonder in te loggen → je komt op de loginpagina.
   2. Log in (`admin` / `admin123`) → je komt op de SECRET-pagina, navbar toont "Ingelogd als admin".
   3. LOGOUT → Secret is weer afgesloten.

## Hoe werkt het? (mogelijke vragen)

| Vraag | Antwoord |
| --- | --- |
| Waar staan de pagina's? | In `src/app`. Elke map met een `page.tsx` is een route: `src/app/skills/page.tsx` → `/skills` (App Router). |
| Waarom een `components`-map? | Navbar, Footer, PageHeader en ProjectCard zijn herbruikbaar. Wijzig ik de navbar, dan verandert die overal. |
| Waar komt de tekst vandaan? | Alles staat in `src/data/profiel.ts`. De pagina's lopen met `.map()` over die lijsten. |
| Wat doet `"use client"`? | De component draait in de browser, nodig voor `useState`, `useEffect` en klikken (Navbar, Contact, Login). Zonder is het een server component. |
| Hoe werkt de API? | `src/app/api/profiel/route.ts` exporteert functies `GET` en `PUT`. Next.js roept de juiste op volgens de HTTP-methode. |
| Hoe kies je het veld bij PUT? | Met een **query parameter**: `new URL(request.url).searchParams.get("veld")`. De nieuwe waarde zit in de **body**: `await request.json()`. |
| Waar worden de gegevens bewaard? | In het geheugen van de server (`src/lib/profielStore.ts`), net als de games-mockdata uit de cursus. Na een herstart staan de startwaarden terug. In een echte app zou dit een database zijn. |
| Welke controles doet de API? | Parameter aanwezig? Bestaand veld? Waarde ingevuld? Geldig e-mailadres/telefoonnummer? Geldige JSON? Anders status **400** met een foutmelding. |
| Welke statuscodes gebruik je? | 200 OK, 400 Bad Request (foute invoer), 401 Unauthorized (niet ingelogd), 403 Forbidden (geen admin), 307 redirect. |
| Hoe werkt de login? | Het formulier stuurt `POST /api/auth/login`. De API controleert de gegevens en zet een **cookie** `user`. |
| Hoe is SECRET beveiligd? | `src/app/secret/page.tsx` leest de cookie **op de server** (`getUser()`); geen cookie → `redirect("/login")`. De pagina wordt dus nooit naar de browser gestuurd. |
| Hoe weet de navbar of je ingelogd bent? | Bij elke paginawissel vraagt ze `GET /api/auth/me`. 200 → ingelogd, 401 → niet. |
| Waarom `httpOnly` op de cookie? | JavaScript in de browser kan de cookie dan niet lezen: veiliger tegen XSS. |
| Authenticatie vs. autorisatie? | Authenticatie = wie ben je (login). Autorisatie = wat mag je (enkel admins op `/admin` en `/api/admin`). |
| Hoe werkt het contactformulier? | Een **server action** (`"use server"` in `contact/actions.ts`) verstuurt de mail met **Nodemailer** via Gmail. Wachtwoorden staan in `.env.local`. |
| Waarom `.env.local`? | Geheime gegevens (Gmail-wachtwoord, adres, gsm) horen niet in de code of op GitHub. `.gitignore` sluit `.env*` uit. |
| Waarom Tailwind CSS? | Opmaak met classes rechtstreeks in de HTML, bv. `rounded-lg px-4`. Eigen kleuren staan in `globals.css` onder `@theme`. |
| Waarom `next/image`? | Afbeeldingen worden automatisch verkleind en lazy geladen, en de layout verspringt niet. |

## Belangrijk om te weten

- **Contactformulier op school**: het schoolnetwerk blokkeert uitgaande mail (poorten 465 en 587). De code werkt, maar test het versturen thuis of via je gsm-hotspot.
- **Test-accounts**: `admin` / `admin123` (rol admin) en `student` / `student123` (rol user).
