import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const kittens = [
    "/secret/kittens/kitten1.jpg",
    "/secret/kittens/kitten2.jpg",
    "/secret/kittens/kitten3.jpg",
    "/secret/kittens/kitten4.jpg",
    "/secret/kittens/kitten5.jpg",
    "/secret/kittens/kitten6.jpg",
];

const vogels = [
    { src: "/secret/vogels/owl.jpg", naam: "Uil" },
    { src: "/secret/vogels/puffin.jpg", naam: "Papegaaiduiker" },
    { src: "/secret/vogels/swan.jpg", naam: "Zwanen" },
    { src: "/secret/vogels/bald-eagle.jpg", naam: "Zeearend" },
    { src: "/secret/vogels/hummingbird.jpg", naam: "Kolibrie" },
    { src: "/secret/vogels/kingfisher.jpg", naam: "IJsvogel" },
];

export default async function SecretPage() {
    const userCookie = (await cookies()).get("user");


    if (!userCookie) {
        redirect("/login");
    }

    const user = JSON.parse(userCookie.value);

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-4xl font-bold text-white">Secret</h1>
                <p className="mt-2 text-slate-400">Welkom {user.username}, deze pagina zie je alleen als je ingelogd bent.</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Kittens</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {kittens.map((foto) => (
                        <Image
                            key={foto}
                            src={foto}
                            alt="Kitten"
                            width={400}
                            height={400}
                            className="h-64 w-full rounded-xl object-cover"
                        />
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Vogels</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {vogels.map((vogel) => (
                        <div key={vogel.src}>
                            <Image
                                src={vogel.src}
                                alt={vogel.naam}
                                width={400}
                                height={400}
                                className="h-64 w-full rounded-xl object-cover"
                            />
                            <p className="mt-1 text-sm text-slate-400">{vogel.naam}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">Vogelfoto&apos;s: U.S. Fish and Wildlife Service (publiek domein)</p>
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
