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

        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (res.status === 400) {
            const data = await res.json();
            setError(data.error);
            return;
        }

        if (res.status === 401) {
            setError("Gebruikersnaam of wachtwoord is fout");
            return;
        }

        if (!res.ok) {
            setError("Login mislukt");
            return;
        }

        router.push("/secret");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-8 rounded-xl border border-white/10 bg-white/5">
            <h1 className="text-3xl font-bold text-white mb-6">Login</h1>

            {error && <p className="text-red-400 mb-4">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    className="w-full rounded-md border border-white/15 bg-white/5 p-2 text-white"
                    placeholder="Gebruikersnaam"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    className="w-full rounded-md border border-white/15 bg-white/5 p-2 text-white"
                    placeholder="Wachtwoord"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className="w-full rounded-md bg-violet-500 p-2 font-semibold text-white hover:bg-violet-600">
                    Login
                </button>
            </form>
        </div>
    );
}
