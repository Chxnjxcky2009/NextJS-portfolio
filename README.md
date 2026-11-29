# NextJS-portfolio

Mijn portfolio voor ICT Labo (6ADT), gebouwd in Next.js met TypeScript en Tailwind CSS.

## Opstarten

```powershell
npm.cmd install
npm.cmd run dev
```

Surf daarna naar http://localhost:3000.

## Pagina's

| Pagina | Uitleg |
| --- | --- |
| `/` | Home met intro en projecten |
| `/about` | Scholing, ervaring en skills |
| `/contact` | Contactformulier (verstuurt mail via nodemailer) |
| `/login` | Loginpagina |
| `/dashboard`, `/profile` | Enkel na login |
| `/admin` | Enkel voor admins |

## API

| Route | Methode | Uitleg |
| --- | --- | --- |
| `/api/profiel` | GET | Mijn gegevens: naam, adres, e-mail, telefoon |
| `/api/auth/login` | POST | Inloggen, zet een cookie |
| `/api/auth/logout` | POST | Uitloggen |
| `/api/auth/me` | GET | Wie is ingelogd? (401 als niemand) |
| `/api/admin` | GET | Enkel admins (401 / 403 anders) |

Test-accounts: `admin` / `admin123` en `student` / `student123`.

## Contactformulier instellen

Maak een `.env.local` in de projectmap (wordt niet mee naar GitHub gepusht):

```
EMAIL_USER=jouwgmail@gmail.com
EMAIL_PASS=app-wachtwoord-van-google
EMAIL_TO=voornaam.achternaam@sgsintpaulus.eu
```

Een app-wachtwoord maak je aan via https://myaccount.google.com/apppasswords.
