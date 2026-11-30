# NextJS-portfolio

Persoonlijk portfolio van Otto Hooghe voor ICT-labo (6ADT), gebouwd met Next.js, TypeScript en Tailwind CSS.

## Opstarten

```powershell
npm.cmd install
npm.cmd run dev
```

Surf daarna naar http://localhost:3000.

## Pagina's

| Pagina | Uitleg |
| --- | --- |
| `/` | Home met intro, foto en uitgelichte projecten |
| `/over-mij` | Wie ik ben, talen en hobby's |
| `/projecten` | Projecten met technologieën en mijn bijdrage |
| `/skills` | Skills per categorie met niveau |
| `/ervaring` | Tijdlijn van opleiding en projecten |
| `/contact` | Contactgegevens (uit de API) en contactformulier |
| `/login` | Loginpagina |
| `/secret` | Enkel na login |
| `/profile`, `/admin` | Beveiligd (admin enkel voor de rol admin) |

## API

| Route | Methode | Uitleg |
| --- | --- | --- |
| `/api/profiel` | GET | Naam, adres, e-mail en telefoon (`?veld=email` voor één veld) |
| `/api/profiel?veld=...` | PUT | Eén veld updaten, body: `{ "waarde": "..." }` |
| `/api/auth/login` | POST | Inloggen, zet een cookie |
| `/api/auth/logout` | POST | Uitloggen |
| `/api/auth/me` | GET | Wie is ingelogd? (401 als niemand) |
| `/api/admin` | GET | Enkel admins (401 / 403 anders) |

Een Postman-collectie met alle calls staat in `postman/Portfolio-API.postman_collection.json`.
Test-accounts: `admin` / `admin123` en `student` / `student123`.

## Instellingen (.env.local)

Maak een `.env.local` in de projectmap. Dit bestand gaat niet mee naar GitHub.

```
EMAIL_USER=jouwgmail@gmail.com
EMAIL_PASS=app-wachtwoord-van-google
EMAIL_TO=ontvanger@voorbeeld.be

PROFIEL_ADRES=Straat 1, 0000 Gemeente
PROFIEL_TELEFOON=+32 ...
```

Uitleg over de code en een demoscript voor het examen staan in [UITLEG.md](UITLEG.md).
