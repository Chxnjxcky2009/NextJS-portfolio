# NextJS-portfolio

Portfolio van Otto Hooghe voor ICT-labo (6ADT).

## Opstarten

```
npm.cmd install
npm.cmd run dev
```

Daarna surfen naar http://localhost:3000

## API

- GET `/api/profiel`: naam, adres, email en telefoon
- PUT `/api/profiel?veld=email` met body `{ "waarde": "..." }`: één veld aanpassen
- POST `/api/auth/login` en `/api/auth/logout`
- GET `/api/auth/me` en `/api/admin`

## .env.local

```
EMAIL_USER=
EMAIL_PASS=
EMAIL_TO=
PROFIEL_ADRES=
PROFIEL_TELEFOON=
```
