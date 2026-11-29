import { NextResponse } from "next/server";
import { getUser } from "@/lib/session";

// Enkel admins mogen deze route oproepen
export async function GET() {
  const user = await getUser();

  if (!user) {
    return NextResponse.json({ error: "Niet ingelogd" }, { status: 401 });
  }

  if (user.role !== "admin") {
    return NextResponse.json({ error: "Geen toegang" }, { status: 403 });
  }

  return NextResponse.json({
    users: 42,
    uptime: "3 dagen",
  });
}
