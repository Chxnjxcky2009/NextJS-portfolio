import { ervaring, profiel, scholing, skills } from "@/data/profiel";

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Over mij</h2>
      <p>{profiel.intro}</p>

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">🎓 Scholing</h3>
        <ul className="space-y-2">
          {scholing.map((s) => (
            <li key={s.periode}>
              <span className="font-medium">{s.periode}</span> – {s.school} ({s.richting})
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">💼 Ervaring</h3>
        <ul className="space-y-2">
          {ervaring.map((e) => (
            <li key={e.periode + e.rol}>
              <span className="font-medium">{e.periode}</span> – {e.rol} bij {e.plaats}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">🛠️ Skills</h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="bg-gray-800 text-white text-sm px-3 py-1 rounded-full">{s}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
