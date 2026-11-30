"use client";
// "use client": deze component draait in de browser, want ze gebruikt state (useState) en effecten.
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = { id: number; username: string; role: string } | null;

const links = [
  { href: "/", label: "Home" },
  { href: "/over-mij", label: "Over mij" },
  { href: "/projecten", label: "Projecten" },
  { href: "/skills", label: "Skills" },
  { href: "/ervaring", label: "Ervaring" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [user, setUser] = useState<User>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Bij elke paginawissel: vraag aan de API wie er ingelogd is.
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  // Actieve link krijgt een andere kleur
  const linkClass = (href: string) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      pathname === href ? "bg-white/10 text-white" : "text-slate-300 hover:text-white hover:bg-white/5"
    }`;

  const navLinks = (
    <>
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={linkClass(l.href)}>
          {l.label}
        </Link>
      ))}
      {/* SECRET staat altijd in de navbar; de pagina zelf stuurt je naar /login als je niet ingelogd bent */}
      <Link href="/secret" className={linkClass("/secret")} title={user ? "Secret" : "Log in om deze pagina te zien"}>
        {user ? "🔓" : "🔒"} Secret
      </Link>
    </>
  );

  const authKnop = user ? (
    <div className="flex items-center gap-3">
      <span className="text-xs text-slate-400">
        Ingelogd als <span className="text-white font-medium">{user.username}</span>
      </span>
      <button onClick={handleLogout} className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/10">
        LOGOUT
      </button>
    </div>
  ) : (
    <Link href="/login" className="rounded-lg bg-linear-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-slate-950 hover:opacity-90">
      LOGIN
    </Link>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070b16]/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg font-bold text-white">
          Otto<span className="text-gradient">.dev</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">{navLinks}</div>
        <div className="hidden lg:block">{authKnop}</div>

        {/* Hamburger-knop op kleine schermen */}
        <button
          className="lg:hidden rounded-lg border border-white/15 px-3 py-2 text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu openen"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        // Klik op een link in het gsm-menu sluit het menu
        <div className="lg:hidden border-t border-white/10 px-5 py-4 flex flex-col gap-1" onClick={() => setMenuOpen(false)}>
          {navLinks}
          <div className="pt-3">{authKnop}</div>
        </div>
      )}
    </nav>
  );
}
