import { NextResponse } from "next/server";
import { users } from "../users";
import { cookies } from "next/headers";


export async function POST(req: Request) {
    const { username, password } = await req.json();


    if (!username || !password) {
        return NextResponse.json(
            { error: "Alle velden zijn verplicht" },
            { status: 400 }
        );
    }

    if (username.trim().length < 3) {
        return NextResponse.json(
            { error: "Gebruikersnaam te kort" },
            { status: 400 }
        );
    }

    if (password.length < 6) {
        return NextResponse.json(
            { error: "Wachtwoord moet minstens 6 tekens bevatten" },
            { status: 400 }
        );
    }

    const cleanUsername = username.trim().toLowerCase();


    const user = users.find(
        (u) => u.username === cleanUsername && u.password === password
    );


    if (!user) {
        return NextResponse.json(
            { error: "Ongeldige login" },
            { status: 401 }
        );
    }


    (await cookies()).set("user", JSON.stringify({
        id: user.id,
        username: user.username,
        role: user.role,
    }));


    return NextResponse.json({ message: "Login succesvol" });
}
