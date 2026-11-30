import { profiel } from "@/data/profiel";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-10">
      <div className="max-w-6xl mx-auto px-5 py-6 flex flex-col sm:flex-row gap-2 justify-between text-sm text-slate-400">
        <p>© 2026 {profiel.naam} · Gemaakt met Next.js en Tailwind CSS</p>
        <div className="flex gap-4">
          <a href={`mailto:${profiel.email}`} className="hover:text-white">E-mail</a>
          <a href={profiel.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
