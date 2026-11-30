import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { profiel, talen } from "@/data/profiel";

export default function OverMijPage() {
  const feiten = [
    { label: "Woonplaats", waarde: profiel.gemeente, icoon: "📍" },
    { label: "Opleiding", waarde: profiel.opleiding, icoon: "🎓" },
    { label: "School", waarde: profiel.school, icoon: "🏫" },
    { label: "E-mail", waarde: profiel.email, icoon: "📧" },
  ];

  return (
    <div>
      <PageHeader label="Over mij" titel={`Ik ben ${profiel.naam}`} tekst={profiel.intro} />

      <div className="grid lg:grid-cols-[300px_1fr] gap-8">
        <aside className="card p-6 h-fit">
          <Image src={profiel.foto} alt={`Foto van ${profiel.naam}`} width={250} height={250} className="rounded-2xl mx-auto" />
          <ul className="mt-6 space-y-3 text-sm">
            {feiten.map((f) => (
              <li key={f.label}>
                <p className="text-slate-400">{f.icoon} {f.label}</p>
                <p className="text-white">{f.waarde}</p>
              </li>
            ))}
          </ul>
        </aside>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="font-display text-xl font-bold text-white mb-2">🎯 Wat ik zoek</h2>
            <p className="text-slate-300">{profiel.zoekt}</p>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-xl font-bold text-white mb-4">🌍 Talen</h2>
            <div className="space-y-4">
              {talen.map((t) => (
                <div key={t.taal}>
                  <div className="flex justify-between text-sm">
                    <span className="text-white">{t.taal}</span>
                    <span className="text-slate-400">{t.niveau}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-linear-to-r from-accent to-accent-2" style={{ width: `${t.score * 20}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-xl font-bold text-white mb-2">⚽ Hobby&apos;s</h2>
            <p className="text-slate-300">{profiel.hobby}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
