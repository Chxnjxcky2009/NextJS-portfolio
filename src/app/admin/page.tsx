import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";

// Enkel voor admins: niet ingelogd -> /login, gewone user -> /dashboard
export default async function AdminPage() {
  const user = await getUser();

  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");

  return (
    <div className="p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <p className="mt-2">
        Admin-data via de API: <a className="text-blue-600 underline" href="/api/admin">/api/admin</a>
      </p>
    </div>
  );
}
