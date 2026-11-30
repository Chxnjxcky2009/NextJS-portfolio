// Herbruikbare titel bovenaan elke pagina
export default function PageHeader({
  label,
  titel,
  tekst,
}: {
  label: string;
  titel: string;
  tekst?: string;
}) {
  return (
    <header className="mb-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent-2">{label}</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2">{titel}</h1>
      {tekst && <p className="mt-4 max-w-2xl text-lg text-slate-400">{tekst}</p>}
    </header>
  );
}
