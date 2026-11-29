import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welkom {user.username}</p>
      <p>Rol: {user.role}</p>
    </div>
  );
}
