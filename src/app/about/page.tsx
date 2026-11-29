import { hobby, profiel, scholing, skills, talen, vakken } from "@/data/profiel";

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
              <span className="font-medium">{s.periode}</span> – {s.richting}, {s.school}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">💼 Wat ik leer in mijn opleiding</h3>
        <ul className="space-y-1">
          {vakken.map((v) => (
            <li key={v.vak}>
              <span className="font-medium">{v.vak}</span>: {v.inhoud}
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

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">🌍 Talen</h3>
        <ul className="space-y-1">
          {talen.map((t) => (
            <li key={t.taal}>
              <span className="font-medium">{t.taal}</span>: {t.niveau}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded shadow p-6">
        <h3 className="text-xl font-semibold mb-3">⚽ Hobby&apos;s</h3>
        <p>{hobby}</p>
      </section>
    </div>
  );
}
