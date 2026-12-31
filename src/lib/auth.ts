import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getConfig } from "./config";
import { readToken, SESSION_COOKIE, type Session } from "./session";

/** Every signed-in page calls this first. */
export async function requireSession(): Promise<Session> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // No cookie means no session, whatever state the settings are in.
  const session = token ? readToken(getConfig(), token) : null;
  if (!session) redirect("/login");
  return session;
}
