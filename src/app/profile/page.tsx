import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getUser } from "@/lib/session";

// Beveiligde pagina (KO H4): enkel zichtbaar na login
export default async function ProfilePage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div>
      <PageHeader label="Beveiligd" titel="Mijn profiel" />
      <div className="card p-6 space-y-2 max-w-md">
        <p><span className="text-slate-400">ID:</span> <span className="text-white">{user.id}</span></p>
        <p><span className="text-slate-400">Gebruikersnaam:</span> <span className="text-white">{user.username}</span></p>
        <p><span className="text-slate-400">Rol:</span> <span className="text-white">{user.role}</span></p>
      </div>
    </div>
  );
}
