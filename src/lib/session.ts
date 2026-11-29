import { cookies } from "next/headers";

export type SessionUser = { id: number; username: string; role: string };

// Leest de ingelogde gebruiker uit de "user"-cookie (of null als niemand ingelogd is)
export async function getUser(): Promise<SessionUser | null> {
  const userCookie = (await cookies()).get("user");
  if (!userCookie) return null;
  try {
    return JSON.parse(userCookie.value) as SessionUser;
  } catch {
    return null;
  }
}
