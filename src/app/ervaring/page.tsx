export default function ErvaringPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Ervaring</h1>

      <div className="space-y-6 border-l-2 border-violet-500/50 pl-6">
        <div>
          <p className="text-sm text-cyan-300">2025 - nu</p>
          <h2 className="text-xl font-bold text-white">Applicatie en Databeheer</h2>
          <p className="text-slate-400">Sint-Paulusschool campus VTI Waregem</p>
          <ul className="mt-3 list-disc pl-5 space-y-1">
            <li>ICT-labo: Next.js, HTML en CSS</li>
            <li>Applicatieontwikkeling: C#</li>
            <li>Applicaties en infrastructuur: Power BI, Word, Excel</li>
            <li>IoT-labo: Python</li>
            <li>Computer- en netwerksystemen: Cisco Packet Tracer</li>
            <li>Databeheer: MySQL</li>
            <li>Elektronica en ICT</li>
          </ul>
        </div>

        <div>
          <p className="text-sm text-cyan-300">Oktober - november 2026</p>
          <h2 className="text-xl font-bold text-white">Groepswerk PressurePoint</h2>
          <p className="text-slate-400">Samen met twee klasgenoten een game gemaakt in Unity en samengewerkt via GitHub.</p>
        </div>

        <div>
          <p className="text-sm text-cyan-300">November 2026</p>
          <h2 className="text-xl font-bold text-white">Eigen game in Unity</h2>
          <p className="text-slate-400">Thuis een 3D-game gemaakt die je als .exe kan spelen.</p>
        </div>

        <div>
          <p className="text-sm text-cyan-300">2026</p>
          <h2 className="text-xl font-bold text-white">JOBexpo</h2>
          <p className="text-slate-400">Gesprekken gehad met bedrijven om een stageplaats te zoeken.</p>
        </div>
      </div>
    </div>
  );
}
