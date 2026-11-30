import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const userCookie = (await cookies()).get("user");

  if (!userCookie) redirect("/login");

  const user = JSON.parse(userCookie.value);

  if (user.role !== "admin") redirect("/secret");

  return <h1 className="text-3xl font-bold text-white">Admin dashboard</h1>;
}
