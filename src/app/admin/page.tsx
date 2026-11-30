import { redirect } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getUser } from "@/lib/session";

// Enkel voor admins: niet ingelogd -> /login, gewone user -> /secret
export default async function AdminPage() {
  const user = await getUser();

  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/secret");

  return (
    <div>
      <PageHeader label="Enkel admins" titel="Admin dashboard" />
      <div className="card p-6">
        <p>
          Admin-data via de API:{" "}
          <a className="text-accent-2 underline" href="/api/admin">/api/admin</a>
        </p>
      </div>
    </div>
  );
}
