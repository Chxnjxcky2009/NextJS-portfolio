"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type User = {
  id: number;
  username: string;
  role: string;
};

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Bij elke paginawissel opnieuw controleren of er iemand is ingelogd
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070b16]/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 py-4 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-lg font-bold text-white">
          <Link href="/">Otto Hooghe</Link>
        </h1>
        <ul className="flex flex-wrap gap-5 items-center text-sm text-slate-300">
          <li>
            <Link href="/" className="hover:text-white">Home</Link>
          </li>
          <li>
            <Link href="/over-mij" className="hover:text-white">Over mij</Link>
          </li>
          <li>
            <Link href="/projecten" className="hover:text-white">Projecten</Link>
          </li>
          <li>
            <Link href="/skills" className="hover:text-white">Skills</Link>
          </li>
          <li>
            <Link href="/ervaring" className="hover:text-white">Ervaring</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </li>
          <li>
            <Link href="/secret" className="hover:text-white">Secret</Link>
          </li>
          {user ? (
            <>
              <li className="text-cyan-300">Ingelogd als {user.username}</li>
              <li>
                <button onClick={handleLogout} className="rounded-md border border-white/20 px-3 py-1 text-white hover:bg-white/10">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href="/login" className="rounded-md bg-violet-500 px-3 py-1 font-semibold text-white hover:bg-violet-600">
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
