"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = { id: number; username: string; role: string } | null;

export default function Navbar() {
  const [user, setUser] = useState<User>(null);
  const pathname = usePathname();
  const router = useRouter();

  // Bij elke paginawissel opnieuw nagaan of er iemand ingelogd is
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">
        <Link href="/">Portfolio</Link>
      </h1>
      <ul className="flex gap-6 items-center">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        {user && <li><Link href="/dashboard">Dashboard</Link></li>}
        {user && <li><Link href="/profile">Profiel</Link></li>}
        {user?.role === "admin" && <li><Link href="/admin">Admin</Link></li>}
        <li className="text-sm text-gray-300">
          {user ? `Ingelogd als ${user.username}` : "Niet ingelogd"}
        </li>
        <li>
          {user ? (
            <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded">
              Logout
            </button>
          ) : (
            <Link href="/login" className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded">
              Login
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
