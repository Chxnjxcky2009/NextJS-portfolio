import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { users } from "../users";

export async function POST(req: Request) {
  let body: { username?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige JSON body" }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";

  // Server-side validatie
  if (!username || !password) {
    return NextResponse.json({ error: "Alle velden zijn verplicht" }, { status: 400 });
  }

  if (username.trim().length < 3) {
    return NextResponse.json({ error: "Gebruikersnaam te kort" }, { status: 400 });
  }

  if (password.length < 6) {
    return NextResponse.json({ error: "Wachtwoord moet minstens 6 tekens bevatten" }, { status: 400 });
  }

  // Sanitatie
  const cleanUsername = username.trim().toLowerCase();

  const user = users.find((u) => u.username === cleanUsername && u.password === password);

  if (!user) {
    return NextResponse.json({ error: "Ongeldige login" }, { status: 401 });
  }

  (await cookies()).set(
    "user",
    JSON.stringify({ id: user.id, username: user.username, role: user.role }),
    { httpOnly: true, sameSite: "lax", path: "/" }
  );

  return NextResponse.json({ message: "Login succesvol" });
}
