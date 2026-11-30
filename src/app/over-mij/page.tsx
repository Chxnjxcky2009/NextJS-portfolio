import Image from "next/image";

export default function OverMijPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Over mij</h1>

      <div className="grid md:grid-cols-[250px_1fr] gap-8">
        <Image src="/otto.png" alt="Foto van Otto Hooghe" width={250} height={250} className="rounded-xl" />

        <div className="space-y-6">
          <p>
            Ik ben Otto Hooghe en ik woon in Wielsbeke. Ik zit in het 6de jaar Applicatie en Databeheer aan
            Sint-Paulusschool campus VTI in Waregem.
          </p>
          <p>
            Op school leer ik software bouwen, met databases werken en problemen oplossen. Ik vind het leuk om
            uit te zoeken hoe iets werkt en om fouten op te sporen tot alles werkt.
          </p>
          <p>
            In mijn vrije tijd game ik graag en speel ik voetbal. Ik sport graag, vooral balsporten.
          </p>

          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white mb-3">Talen</h2>
            <ul className="space-y-1">
              <li>Nederlands: moedertaal</li>
              <li>Engels: goed</li>
              <li>Frans: basis</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
