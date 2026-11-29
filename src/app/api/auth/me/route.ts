import { NextResponse } from "next/server";
import { getUser } from "@/lib/session";

// Geeft de ingelogde gebruiker terug (gebruikt door de navbar)
export async function GET() {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });
  }
  return NextResponse.json({ user });
}
