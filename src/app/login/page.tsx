"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Frontend-validatie (gebruiksvriendelijk); de API controleert alles opnieuw
    if (!username.trim() || !password) {
      setError("Vul alle velden in");
      return;
    }
    if (username.trim().length < 3) {
      setError("Gebruikersnaam moet minstens 3 tekens bevatten");
      return;
    }
    if (password.length < 6) {
      setError("Wachtwoord moet minstens 6 tekens bevatten");
      return;
    }

    let res: Response;
    try {
      res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
    } catch {
      setError("Kon geen verbinding maken met de server");
      return;
    }

    // Verschillende foutmeldingen op basis van statuscode
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      if (res.status === 400) setError(data.error ?? "Ongeldige invoer");
      else if (res.status === 401) setError("Gebruikersnaam of wachtwoord is fout");
      else if (res.status === 403) setError("Je hebt geen rechten voor deze actie");
      else setError("Er ging iets mis op de server");
      return;
    }

    // Gelukt: naar de SECRET-pagina
    router.push("/secret");
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto mt-10 card p-8">
      <p className="text-3xl">🔒</p>
      <h1 className="font-display text-3xl font-bold text-white mt-2">Login</h1>
      <p className="text-slate-400 mt-1 mb-6">Log in om de SECRET-pagina te bekijken.</p>

      {error && (
        <p className="bg-red-500/15 border border-red-400/40 text-red-300 p-3 rounded-lg mb-4">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input"
          placeholder="Gebruikersnaam"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="input"
          placeholder="Wachtwoord"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full rounded-lg bg-linear-to-r from-accent to-accent-2 p-3 font-semibold text-slate-950 hover:opacity-90">
          LOGIN
        </button>
      </form>
    </div>
  );
}
