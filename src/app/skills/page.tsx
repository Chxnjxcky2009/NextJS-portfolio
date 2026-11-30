import PageHeader from "@/components/PageHeader";
import { skillGroepen } from "@/data/profiel";

const niveaus = ["", "Basis", "Op weg", "Goed", "Sterk", "Expert"];

export default function SkillsPage() {
  return (
    <div>
      <PageHeader
        label="Skills"
        titel="Wat ik kan"
        tekst="Talen, frameworks en tools die ik op school en in mijn eigen projecten gebruik."
      />
      <div className="grid md:grid-cols-2 gap-6">
        {skillGroepen.map((groep) => (
          <section key={groep.titel} className="card p-6">
            <h2 className="font-display text-xl font-bold text-white mb-5">
              {groep.icoon} {groep.titel}
            </h2>
            <ul className="space-y-4">
              {groep.skills.map((skill) => (
                <li key={skill.naam}>
                  <div className="flex justify-between text-sm">
                    <span className="text-white">{skill.naam}</span>
                    <span className="text-slate-400">{niveaus[skill.score]}</span>
                  </div>
                  {/* 5 blokjes; zoveel als de score worden ingekleurd */}
                  <div className="mt-2 grid grid-cols-5 gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-2 rounded-full ${i <= skill.score ? "bg-linear-to-r from-accent to-accent-2" : "bg-white/10"}`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
