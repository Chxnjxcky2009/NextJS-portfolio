import Image from "next/image";

const projecten = [
  {
    naam: "NextJS-portfolio",
    afbeelding: "",
    wat: "Mijn portfolio website met een contactformulier, een API en een login.",
    technologieen: ["Next.js", "TypeScript", "Tailwind CSS", "Nodemailer"],
    bijdrage: "Ik heb de hele website alleen gemaakt.",
    link: "https://github.com/Chxnjxcky2009/NextJS-portfolio",
  },
  {
    naam: "PressurePoint",
    afbeelding: "/projecten/pressurepoint.png",
    wat: "Een 2D-game op een grid waar helden en vijanden om beurten bewegen en vechten. We maakten dit met drie.",
    technologieen: ["Unity", "C#", "GitHub"],
    bijdrage: "Ik maakte de healthbars, de beweging en beurten van de ghoul, de boog en heb de code makkelijker instelbaar gemaakt in de Inspector.",
    link: "https://github.com/mathias599/PressurePoint",
  },
  {
    naam: "Sonic Game",
    afbeelding: "",
    wat: "Een 3D-game in Unity waarin je heel snel door een grote wereld loopt, met loopings, tricks en races tegen de klok.",
    technologieen: ["Unity", "C#", "GitHub"],
    bijdrage: "Mijn eigen project. Ik maakte onder andere de beweging, het menu en de races.",
    link: "https://github.com/Chxnjxcky2009/Sonic-Game",
  },
  {
    naam: "ExampleProject",
    afbeelding: "",
    wat: "Het oefenproject uit de lessen ICT-labo met een games-API en een login.",
    technologieen: ["Next.js", "TypeScript", "Tailwind CSS"],
    bijdrage: "De oefeningen uit de cursus uitgewerkt.",
    link: "",
  },
];

export default function ProjectenPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Projecten</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {projecten.map((project) => (
          <div key={project.naam} className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
            {project.afbeelding ? (
              <Image src={project.afbeelding} alt={project.naam} width={600} height={340} className="w-full h-44 object-cover" />
            ) : (
              <div className="h-44 bg-gradient-to-br from-violet-600/40 to-cyan-500/30 flex items-center justify-center text-2xl font-bold text-white">
                {project.naam}
              </div>
            )}

            <div className="p-6 space-y-3">
              <h2 className="text-xl font-bold text-white">{project.naam}</h2>
              <p>{project.wat}</p>

              <div className="flex flex-wrap gap-2">
                {project.technologieen.map((tech) => (
                  <span key={tech} className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-sm text-slate-400">
                <span className="font-semibold text-white">Mijn bijdrage: </span>
                {project.bijdrage}
              </p>

              {project.link && (
                <a href={project.link} target="_blank" className="inline-block text-sm text-violet-300 hover:underline">
                  Bekijk op GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
