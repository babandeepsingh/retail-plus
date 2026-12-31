import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { Config } from "./config";

export type Role = "owner" | "viewer";
export type Session = { role: Role; username: string };

export const SESSION_COOKIE = "retail_session";
export const SESSION_SECONDS = 12 * 60 * 60;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

function credentials(c: Config, role: Role) {
  return role === "owner"
    ? { username: c.OWNER_USERNAME, password: c.OWNER_PASSWORD }
    : { username: c.VIEWER_USERNAME, password: c.VIEWER_PASSWORD };
}

export function checkCredentials(c: Config, username: string, password: string): Session | null {
  let found: Session | null = null;
  // Both logins are always compared, so timing does not reveal which one matched.
  for (const role of ["owner", "viewer"] as const) {
    const want = credentials(c, role);
    const ok = [same(username, want.username), same(password, want.password)].every(Boolean);
    if (ok && want.username && want.password) found = { role, username: want.username };
  }
  return found;
}

/** The signature covers the current username and password, so changing either signs everyone out. */
function sign(c: Config, role: Role, payload: string) {
  const { username, password } = credentials(c, role);
  return createHmac("sha256", c.AUTH_SECRET).update(JSON.stringify([payload, username, password])).digest("base64url");
}

export function createToken(c: Config, role: Role, now = Date.now()) {
  const payload = `${role}.${Math.floor(now / 1000) + SESSION_SECONDS}`;
  return `${payload}.${sign(c, role, payload)}`;
}

export function readToken(c: Config, token: string | undefined, now = Date.now()): Session | null {
  const m = /^(owner|viewer)\.(\d{1,12})\.([\w-]{43})$/.exec(token ?? "");
  if (!m) return null;
  const role = m[1] as Role;
  const { username, password } = credentials(c, role);
  if (!username || !password) return null;
  if (!same(m[3]!, sign(c, role, `${role}.${m[2]}`)) || Number(m[2]) * 1000 <= now) return null;
  return { role, username };
}
