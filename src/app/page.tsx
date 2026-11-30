import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="grid md:grid-cols-[1fr_auto] gap-10 items-center pt-6">
        <div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white">
            Hallo, ik ben <span className="text-gradient">Otto</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300">Leerling 6de jaar Applicatie en Databeheer</p>
          <p className="mt-4 max-w-xl text-slate-400">
            Ik zit in mijn laatste jaar aan VTI Waregem. Op school leer ik programmeren en werken met databases,
            en thuis maak ik graag eigen projecten zoals websites en games.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projecten" className="rounded-md bg-violet-500 px-6 py-3 font-semibold text-white hover:bg-violet-600">
              Mijn projecten
            </Link>
            <Link href="/contact" className="rounded-md border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Contact
            </Link>
          </div>
        </div>

        <Image
          src="/otto.png"
          alt="Foto van Otto Hooghe"
          width={250}
          height={250}
          loading="eager"
          className="mx-auto rounded-full border-4 border-violet-500/60"
        />
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Waar ik aan werk</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Portfolio</h3>
            <p className="mt-2 text-sm text-slate-400">Deze website, gemaakt in Next.js voor ICT-labo.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">PressurePoint</h3>
            <p className="mt-2 text-sm text-slate-400">Een 2D-game in Unity die we met drie maakten.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold text-white">Sonic Game</h3>
            <p className="mt-2 text-sm text-slate-400">Mijn eigen 3D-game in Unity waarin je heel snel kan lopen.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
