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

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-2"
          placeholder="Gebruikersnaam"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="w-full border p-2"
          placeholder="Wachtwoord"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-black text-white p-2">Login</button>
      </form>
    </div>
  );
}
