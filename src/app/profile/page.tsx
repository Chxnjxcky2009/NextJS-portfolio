import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

// Beveiligde pagina: enkel zichtbaar na login
export default async function ProfilePage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="p-6 bg-white rounded shadow space-y-2">
      <h1 className="text-2xl font-bold">Mijn profiel</h1>
      <p><span className="font-medium">ID:</span> {user.id}</p>
      <p><span className="font-medium">Gebruikersnaam:</span> {user.username}</p>
      <p><span className="font-medium">Rol:</span> {user.role}</p>
    </div>
  );
}
