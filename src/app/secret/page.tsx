import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

// Grappige katten, gemaakt met cataas.com en opgeslagen in public/secret
const memes = [
    { src: "/secret/kat1.jpg", tekst: "Ik na 1 uur debuggen" },
    { src: "/secret/kat2.jpg", tekst: "Het werkt maar ik weet niet waarom" },
    { src: "/secret/kat3.png", tekst: "npm run dev" },
    { src: "/secret/kat4.jpg", tekst: "Wie heeft mijn code aangepast" },
    { src: "/secret/kat5.jpg", tekst: "Nog 1 bugje fixen" },
    { src: "/secret/kat6.jpg", tekst: "Examen ICT-labo" },
];

export default async function SecretPage() {
    const userCookie = (await cookies()).get("user");


    if (!userCookie) {
        redirect("/login");
    }

    const user = JSON.parse(userCookie.value);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold text-white">Secret</h1>
                <p className="mt-2 text-slate-400">Welkom {user.username}, deze pagina zie je alleen als je ingelogd bent.</p>
                <p className="text-slate-400">Rol: {user.role}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                    <h2 className="font-semibold text-white">Voetbal</h2>
                    <p className="mt-2 text-sm text-slate-400">Buiten school speel ik voetbal. Ik sport graag, vooral balsporten.</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                    <h2 className="font-semibold text-white">Gamen</h2>
                    <p className="mt-2 text-sm text-slate-400">Ik game graag en maak ook zelf games in Unity.</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                    <h2 className="font-semibold text-white">Volgend jaar</h2>
                    <p className="mt-2 text-sm text-slate-400">Ik ben op zoek naar een stageplaats om ervaring op te doen.</p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Grappige katten</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {memes.map((meme) => (
                        <Image
                            key={meme.src}
                            src={meme.src}
                            alt={meme.tekst}
                            width={400}
                            height={400}
                            className="h-72 w-full rounded-xl bg-black object-contain"
                        />
                    ))}
                </div>
            </div>

            <div className="flex gap-3">
                <Link href="/profile" className="rounded-md border border-white/20 px-4 py-2 text-white hover:bg-white/10">
                    Mijn profiel
                </Link>
                {user.role === "admin" && (
                    <Link href="/admin" className="rounded-md border border-violet-400/50 px-4 py-2 text-violet-300 hover:bg-violet-500/10">
                        Admin
                    </Link>
                )}
            </div>
        </div>
    );
}
