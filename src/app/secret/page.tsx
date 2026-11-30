import Link from "next/link";
import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getUser } from "@/lib/session";

// SECRET-pagina: enkel bereikbaar als je ingelogd bent.
// Dit is een server component: de cookie wordt op de server gelezen, VOOR de pagina naar de browser gaat.
// Niet ingelogd? Dan stuurt redirect() je meteen door naar /login.
export default async function SecretPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  const weetjes = [
    { icoon: "⚽", titel: "Voetbal", tekst: "Naast programmeren sta ik graag op het veld. Teamwork op het veld = teamwork in een Git-repo." },
    { icoon: "🎮", titel: "Gamen én games maken", tekst: "Ik speel niet alleen games, ik bouw ze ook: mijn speedster-game draait als losse .exe." },
    { icoon: "🧠", titel: "Debuggen", tekst: "Het leukste aan programmeren? Een bug vinden die al een uur verstopt zat." },
  ];

  const stack = [
    { laag: "Frontend", uitleg: "Next.js-pagina's met React-componenten en Tailwind CSS" },
    { laag: "API", uitleg: "Route handlers in src/app/api (GET, PUT, POST)" },
    { laag: "Auth", uitleg: "Login-API zet een httpOnly-cookie; pagina's lezen die op de server" },
    { laag: "Mail", uitleg: "Server action met Nodemailer via Gmail" },
  ];

  return (
    <div className="space-y-10">
      <PageHeader
        label="🔓 Secret"
        titel={`Welkom achter de schermen, ${user.username}!`}
        tekst="Deze pagina zie je enkel na het inloggen. Hier vertel ik iets meer over mezelf en over hoe deze website werkt."
      />

      <section className="card p-6 flex flex-wrap gap-6">
        <div>
          <p className="text-sm text-slate-400">Ingelogd als</p>
          <p className="text-white font-semibold">{user.username}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Rol</p>
          <p className="text-white font-semibold">{user.role}</p>
        </div>
        <div className="flex gap-3 ml-auto items-center">
          <Link href="/profile" className="rounded-lg border border-white/15 px-4 py-2 text-sm hover:bg-white/10">
            Mijn profiel
          </Link>
          {user.role === "admin" && (
            <Link href="/admin" className="rounded-lg border border-accent/50 px-4 py-2 text-sm text-accent hover:bg-accent/10">
              Admin
            </Link>
          )}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-white mb-4">Weetjes over mij</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {weetjes.map((w) => (
            <div key={w.titel} className="card p-6">
              <p className="text-3xl">{w.icoon}</p>
              <h3 className="font-semibold text-white mt-3">{w.titel}</h3>
              <p className="text-slate-400 mt-1 text-sm">{w.tekst}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-white mb-4">Zo werkt deze website</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {stack.map((s) => (
            <div key={s.laag} className="card p-5">
              <p className="text-accent-2 font-semibold">{s.laag}</p>
              <p className="text-slate-300 text-sm mt-1">{s.uitleg}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
