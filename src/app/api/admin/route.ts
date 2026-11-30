import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const userCookie = (await cookies()).get("user");

  if (!userCookie) {
    return NextResponse.json(
      { error: "Niet ingelogd" },
      { status: 401 }
    );
  }

  const user = JSON.parse(userCookie.value);

  if (user.role !== "admin") {
    return NextResponse.json(
      { error: "Geen toegang" },
      { status: 403 }
    );
  }

  return NextResponse.json({
    users: 42,
    uptime: "3 dagen",
  });
}
