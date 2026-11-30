import PageHeader from "@/components/PageHeader";
import { ervaring } from "@/data/profiel";

const kleur: Record<string, string> = {
  Opleiding: "bg-accent/20 text-accent",
  Project: "bg-accent-2/20 text-accent-2",
  Stage: "bg-emerald-400/20 text-emerald-300",
};

export default function ErvaringPage() {
  return (
    <div>
      <PageHeader
        label="Ervaring"
        titel="Mijn traject"
        tekst="Mijn opleiding, projecten en de stappen richting een stageplaats, als tijdlijn."
      />

      {/* Tijdlijn: verticale lijn links met een bolletje per item */}
      <ol className="relative border-l border-white/10 ml-3 space-y-8">
        {ervaring.map((item) => (
          <li key={item.titel} className="ml-8">
            <span className="absolute -left-2 mt-6 h-4 w-4 rounded-full bg-linear-to-r from-accent to-accent-2 ring-4 ring-[#070b16]" />
            <div className="card p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${kleur[item.soort]}`}>{item.soort}</span>
                <span className="text-sm text-slate-400">{item.periode}</span>
              </div>
              <h2 className="font-display mt-3 text-xl font-bold text-white">{item.titel}</h2>
              <p className="text-slate-400">{item.plaats}</p>
              <ul className="mt-4 space-y-1 text-slate-300">
                {item.punten.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-accent">▹</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
