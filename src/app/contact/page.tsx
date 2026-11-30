"use client";

import React, { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { sendContactMail } from "./actions";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Gegevens = { naam: string; adres: string; email: string; telefoon: string };

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [gegevens, setGegevens] = useState<Gegevens | null>(null);

  // Mijn contactgegevens komen uit mijn eigen API (GET /api/profiel).
  // Pas je ze aan met een PUT in Postman, dan zie je de nieuwe waarde hier na het herladen.
  useEffect(() => {
    fetch("/api/profiel")
      .then((res) => res.json())
      .then(setGegevens)
      .catch(() => setGegevens(null));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg(null);

    // FormData uit het formulier – dit wordt rechtstreeks naar de server action gestuurd
    const fd = new FormData(e.currentTarget);

    try {
      const result = await sendContactMail(fd);
      if (result.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(result.error ?? "Onbekende fout");
      }
    } catch (err) {
      console.error("Client error:", err);
      setStatus("error");
      setErrorMsg("Kon geen verbinding maken met de server.");
    }
  };

  const kaartjes = gegevens
    ? [
        { icoon: "👤", label: "Naam", waarde: gegevens.naam },
        { icoon: "📧", label: "E-mail", waarde: gegevens.email, href: `mailto:${gegevens.email}` },
        { icoon: "📞", label: "Telefoon", waarde: gegevens.telefoon, href: `tel:${gegevens.telefoon.replace(/\s/g, "")}` },
        { icoon: "📍", label: "Adres", waarde: gegevens.adres },
      ]
    : [];

  return (
    <div>
      <PageHeader label="Contact" titel="Laten we praten" tekst="Vragen, een stageplaats of gewoon hallo zeggen? Stuur me een bericht." />

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8">
        <div className="space-y-4">
          {gegevens === null && <p className="text-slate-400">Gegevens laden...</p>}
          {kaartjes.map((k) => (
            <div key={k.label} className="card p-5 flex gap-4 items-center">
              <span className="text-2xl">{k.icoon}</span>
              <div>
                <p className="text-sm text-slate-400">{k.label}</p>
                {k.href ? (
                  <a href={k.href} className="text-white hover:text-accent-2">{k.waarde}</a>
                ) : (
                  <p className="text-white">{k.waarde}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6">
          {status === "success" && (
            <p className="bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 p-3 rounded-lg mb-4">
              Je bericht is verzonden!
            </p>
          )}

          {status === "error" && (
            <p className="bg-red-500/15 border border-red-400/40 text-red-300 p-3 rounded-lg mb-4">{errorMsg}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Naam</label>
              <input name="name" value={form.name} onChange={handleChange} className="input" required />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">E-mail</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="input" required />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bericht</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={6} className="input" required />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-lg bg-linear-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-slate-950 hover:opacity-90 disabled:opacity-50"
            >
              {status === "sending" ? "Verzenden..." : "Versturen"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
