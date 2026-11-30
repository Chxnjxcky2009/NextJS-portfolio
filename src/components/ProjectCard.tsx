import Image from "next/image";
import type { Project } from "@/data/profiel";

// Eén projectkaart: afbeelding (of emoji), wat, technologieën en mijn bijdrage
export default function ProjectCard({ project, kort = false }: { project: Project; kort?: boolean }) {
  return (
    <article className="card overflow-hidden flex flex-col hover:border-accent/50 transition">
      <div className="relative h-44 bg-linear-to-br from-accent/30 via-slate-900 to-accent-2/20 flex items-center justify-center">
        {project.afbeelding ? (
          <Image src={project.afbeelding} alt={project.naam} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        ) : (
          <span className="text-6xl">{project.emoji}</span>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          {project.type}
        </span>
      </div>

      <div className="p-6 flex flex-col gap-4 flex-1">
        <div>
          <p className="text-xs text-slate-400">{project.periode}</p>
          <h3 className="font-display text-xl font-bold text-white">{project.naam}</h3>
        </div>

        <p className="text-slate-300">{project.wat}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologieen.map((t) => (
            <span key={t} className="rounded-full border border-accent-2/30 bg-accent-2/10 px-3 py-1 text-xs text-accent-2">
              {t}
            </span>
          ))}
        </div>

        {!kort && (
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Mijn bijdrage</h4>
            <ul className="space-y-1 text-sm text-slate-300">
              {project.bijdrage.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-accent">▹</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="mt-auto text-sm font-semibold text-accent-2 hover:underline">
            Bekijk op GitHub →
          </a>
        )}
      </div>
    </article>
  );
}
