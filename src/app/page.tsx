import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { profiel, projecten, skillGroepen } from "@/data/profiel";

export default function Home() {
  const alleSkills = skillGroepen.flatMap((g) => g.skills.map((s) => s.naam));

  return (
    <div className="space-y-20">
      {/* Hero: grote intro bovenaan */}
      <section className="grid md:grid-cols-[1fr_auto] gap-10 items-center pt-6">
        <div>
          <p className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-slate-300">
            👋 Welkom op mijn portfolio
          </p>
          <h1 className="font-display mt-6 text-5xl sm:text-6xl font-bold leading-tight text-white">
            Hoi, ik ben <span className="text-gradient">{profiel.voornaam}</span>
          </h1>
          <p className="mt-2 text-xl text-slate-300">{profiel.rol}</p>
          <p className="mt-6 max-w-xl text-lg text-slate-400">{profiel.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projecten" className="rounded-lg bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-slate-950 hover:opacity-90">
              Bekijk mijn projecten
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Contacteer mij
            </Link>
          </div>
        </div>

        <div className="relative mx-auto">
          <div className="absolute -inset-3 rounded-full bg-linear-to-r from-accent to-accent-2 opacity-60 blur-2xl" />
          <Image
            src={profiel.foto}
            alt={`Foto van ${profiel.naam}`}
            width={260}
            height={260}
            priority
            className="relative rounded-full border-4 border-white/10 object-cover"
          />
        </div>
      </section>

      {/* Snelle cijfers */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { getal: projecten.length, label: "Projecten" },
          { getal: alleSkills.length, label: "Skills" },
          { getal: 3, label: "Talen" },
          { getal: "6de", label: "Jaar ADT" },
        ].map((s) => (
          <div key={s.label} className="card p-5 text-center">
            <p className="font-display text-3xl font-bold text-gradient">{s.getal}</p>
            <p className="text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Uitgelichte projecten */}
      <section>
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display text-3xl font-bold text-white">Uitgelichte projecten</h2>
          <Link href="/projecten" className="text-sm font-semibold text-accent-2 hover:underline">
            Alle projecten →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {projecten.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} kort />
          ))}
        </div>
      </section>

      {/* Skills als labels */}
      <section className="card p-8">
        <h2 className="font-display text-2xl font-bold text-white mb-4">Waar ik mee werk</h2>
        <div className="flex flex-wrap gap-2">
          {alleSkills.map((s) => (
            <span key={s} className="rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm">
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
