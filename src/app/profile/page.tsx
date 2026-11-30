import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const userCookie = (await cookies()).get("user");


    if (!userCookie) {
        redirect("/login");
    }

    const user = JSON.parse(userCookie.value);

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-4">Profiel</h1>
            <p>ID: {user.id}</p>
            <p>Gebruikersnaam: {user.username}</p>
            <p>Rol: {user.role}</p>
        </div>
    );
}
