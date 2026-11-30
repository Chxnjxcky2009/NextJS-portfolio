import { cookies } from "next/headers";
import { NextResponse } from "next/server";

// Geeft de ingelogde gebruiker terug (uit de cookie), of null als niemand is ingelogd
export async function GET() {
    const userCookie = (await cookies()).get("user");

    if (!userCookie) {
        return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user: JSON.parse(userCookie.value) });
}
