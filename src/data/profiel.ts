// ✏️ Alle inhoud van mijn portfolio staat in dit ene bestand.
// De pagina's lezen hieruit, zodat ik tekst kan aanpassen zonder in de pagina-code te zoeken.
// Mijn volledig adres en gsm-nummer staan in .env.local (niet op GitHub, want de repo is publiek).

export const profiel = {
  naam: "Otto Hooghe",
  voornaam: "Otto",
  rol: "Junior developer in opleiding",
  opleiding: "Applicatie en Databeheer",
  school: "Sint-Paulusschool campus VTI Waregem",
  gemeente: "Wielsbeke, België",
  email: "ottohooghe@gmail.com",
  github: "https://github.com/Chxnjxcky2009",
  foto: "/otto.png",
  tagline: "Ik bouw websites, games en apps, en zoek graag uit hoe systemen achter de schermen werken.",
  intro:
    "Ik ben Otto, leerling in mijn laatste jaar Applicatie en Databeheer. Op school leer ik software bouwen, met databases werken en problemen oplossen. Thuis werk ik aan eigen projecten, van websites in Next.js tot games in Unity.",
  zoekt:
    "Ik zoek een stageplaats waar ik ervaring kan opdoen en bijleren: programmeren, systemen configureren en fouten opsporen spreken me het meest aan.",
  hobby:
    "In mijn vrije tijd game ik graag: dat traint mijn probleemoplossend en strategisch denken. Ik sport ook graag, vooral balsporten. Zelf speel ik voetbal.",
};

export const talen = [
  { taal: "Nederlands", niveau: "Moedertaal", score: 5 },
  { taal: "Engels", niveau: "Gevorderd (B2–C2)", score: 4 },
  { taal: "Frans", niveau: "Basis (A1–B1)", score: 2 },
];

// ---------- Projecten ----------
export type Project = {
  slug: string;
  naam: string;
  type: "Solo" | "Teamproject" | "Schoolproject";
  periode: string;
  afbeelding?: string; // pad in /public, optioneel
  emoji: string; // visual als er geen afbeelding is
  wat: string;
  technologieen: string[];
  bijdrage: string[];
  link?: string;
};

export const projecten: Project[] = [
  {
    slug: "portfolio",
    naam: "NextJS-portfolio",
    type: "Solo",
    periode: "2026",
    emoji: "🌐",
    wat: "Deze website: een persoonlijk portfolio met meerdere pagina's, een contactformulier dat e-mails verstuurt, een eigen API (GET en PUT) en een login met een beveiligde SECRET-pagina.",
    technologieen: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Nodemailer", "Postman", "Git"],
    bijdrage: [
      "Volledige opbouw van de webapp en het design",
      "API-routes voor mijn gegevens (GET en PUT met parameter)",
      "Login met cookies en beveiligde pagina's",
    ],
    link: "https://github.com/Chxnjxcky2009/NextJS-portfolio",
  },
  {
    slug: "pressurepoint",
    naam: "PressurePoint",
    type: "Teamproject",
    periode: "Okt – nov 2026",
    afbeelding: "/projecten/pressurepoint.png",
    emoji: "⚔️",
    wat: "Een 2D tactische game op een grid: helden en vijanden (zoals een ghoul en een wolf) bewegen om beurten over gras- en bergtegels en vechten tegen elkaar. Gemaakt in een team van drie, via één gedeelde GitHub-repo.",
    technologieen: ["Unity", "C#", "Git & GitHub", "Visual Studio"],
    bijdrage: [
      "Healthbars voor de units (knight en ghoul)",
      "Beweging en beurten van de ghoul, betere movement van de knight",
      "Boog-aanval en de regel dat de knight geen afstandsschade doet",
      "Code voorzien van commentaar en instelbaar gemaakt via de Unity Inspector",
    ],
    link: "https://github.com/mathias599/PressurePoint",
  },
  {
    slug: "speedster",
    naam: "Sonic Game (speedster-game)",
    type: "Solo",
    periode: "Nov 2026",
    emoji: "⚡",
    wat: "Een 3D-speedster-game in een open wereld van 4 x 4 km: razendsnel rennen met momentum, loopings, tricks en races tegen de klok. Te spelen als losse .exe zonder Unity-editor.",
    technologieen: ["Unity", "C#", "Post-processing", "Git & GitHub"],
    bijdrage: [
      "Momentum-beweging, spin dash, air dash en een camera die meebeweegt",
      "HUD, pauzemenu met instellingen en races tegen de klok",
      "Prestatiemeter (FPS, processor/videokaart) en optimalisaties tegen haperen",
    ],
    link: "https://github.com/Chxnjxcky2009/Sonic-Game",
  },
  {
    slug: "exampleproject",
    naam: "ExampleProject",
    type: "Schoolproject",
    periode: "2026",
    emoji: "🎮",
    wat: "Het oefenproject uit de lessen ICT-labo: een Next.js-site met een games-API (GET, POST, PUT, DELETE), een contactformulier en een login.",
    technologieen: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    bijdrage: ["Alle oefeningen uit de cursus zelf uitgewerkt", "Basis voor dit portfolio"],
  },
];

// ---------- Skills ----------
// score = hoe goed ik het kan, van 1 (basis) tot 5 (sterk). ✏️ Pas gerust aan.
export const skillGroepen = [
  {
    titel: "Webdevelopment",
    icoon: "🌐",
    skills: [
      { naam: "HTML & CSS", score: 4 },
      { naam: "Next.js / React", score: 3 },
      { naam: "TypeScript", score: 3 },
      { naam: "Tailwind CSS", score: 3 },
    ],
  },
  {
    titel: "Programmeren",
    icoon: "💻",
    skills: [
      { naam: "C#", score: 4 },
      { naam: "Python", score: 3 },
      { naam: "Unity", score: 3 },
    ],
  },
  {
    titel: "Data",
    icoon: "🗄️",
    skills: [
      { naam: "MySQL", score: 3 },
      { naam: "SQL Server", score: 3 },
      { naam: "Power BI", score: 3 },
      { naam: "Excel", score: 4 },
    ],
  },
  {
    titel: "Tools & netwerken",
    icoon: "🛠️",
    skills: [
      { naam: "Git & GitHub", score: 3 },
      { naam: "Postman", score: 3 },
      { naam: "Cisco Packet Tracer", score: 3 },
      { naam: "Word, PowerPoint, Outlook, Teams", score: 4 },
    ],
  },
];

// ---------- Ervaring (tijdlijn) ----------
export const ervaring = [
  {
    periode: "2025 – heden",
    titel: "Applicatie en Databeheer",
    plaats: "Sint-Paulusschool campus VTI Waregem",
    soort: "Opleiding",
    punten: [
      "ICT-labo: Next.js, HTML en CSS",
      "Applicatieontwikkeling: C#",
      "Applicaties en infrastructuur: Power BI, Word, Excel",
      "IoT-labo: Python",
      "Computer- en netwerksystemen: Cisco Packet Tracer, werken aan computers",
      "Databeheer: MySQL",
      "Elektronica en ICT",
    ],
  },
  {
    periode: "Okt – nov 2026",
    titel: "Teamproject PressurePoint",
    plaats: "Team van 3 klasgenoten",
    soort: "Project",
    punten: [
      "Samenwerken in één GitHub-repo met branches en merges",
      "Mijn deel: healthbars, beweging en beurten van units",
    ],
  },
  {
    periode: "Nov 2026",
    titel: "Eigen game: speedster-game",
    plaats: "Persoonlijk project",
    soort: "Project",
    punten: ["Een volledige 3D-game in Unity, gebouwd tot een losse .exe"],
  },
  {
    periode: "Najaar 2026",
    titel: "JOBexpo",
    plaats: "Kennismaking met bedrijven",
    soort: "Stage",
    punten: ["Gesprekken met bedrijven op zoek naar een stageplaats"],
  },
];
