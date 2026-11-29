import Link from "next/link";
import { profiel, projecten } from "@/data/profiel";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded shadow p-6">
        <h2 className="text-3xl font-bold">Welkom! Ik ben {profiel.naam} 👋</h2>
        <p className="text-gray-600 mt-1">{profiel.titel}</p>
        <p className="mt-4">{profiel.intro}</p>
        <div className="mt-4 flex gap-3">
          <Link href="/about" className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700">
            Meer over mij
          </Link>
          <Link href="/contact" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Contacteer mij
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Projecten 🚀</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projecten.map((p) => (
            <a key={p.naam} href={p.link} target="_blank" rel="noreferrer"
               className="block bg-white rounded shadow p-4 hover:shadow-md">
              <h3 className="font-semibold text-lg">{p.naam}</h3>
              <p className="text-gray-600 mt-1">{p.beschrijving}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
