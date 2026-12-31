import { cookies } from "next/headers";
import { z } from "zod";
import { db } from "@/db";
import { ApiError, publicRoute, readBody } from "@/lib/api";
import { getConfig } from "@/lib/config";
import { checkCredentials, createToken, SESSION_COOKIE, SESSION_SECONDS } from "@/lib/session";
import { writeAudit } from "@/lib/shop";
import { bucketFor, clearAttempts, countAttempt, MAX_ATTEMPTS, WINDOW_MINUTES } from "@/lib/throttle";

const schema = z.object({ username: z.string().max(200), password: z.string().max(500) });

export const POST = publicRoute(async (req) => {
  const config = getConfig();
  const { username, password } = await readBody(req, schema);
  const bucket = bucketFor(req);
  const attempts = await countAttempt(bucket);
  if (attempts > MAX_ATTEMPTS) {
    // Logged once per block, so guessing cannot fill the log.
    if (attempts === MAX_ATTEMPTS + 1)
      await db().transaction((tx) => writeAudit(tx, { actor: "Visitor", action: "Blocked", subject: "Too many wrong sign-ins" }));
    throw new ApiError(429, `Too many attempts. Try again in ${WINDOW_MINUTES} minutes.`);
  }
  const session = checkCredentials(config, username.trim(), password);
  if (!session) throw new ApiError(401, "The username or password is wrong.");

  await clearAttempts(bucket);
  await db().transaction((tx) => writeAudit(tx, { actor: session.username, action: "Signed in", subject: "Session" }));
  (await cookies()).set(SESSION_COOKIE, createToken(config, session.role), {
    httpOnly: true,
    secure: config.APP_URL.startsWith("https:"),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return Response.json({ role: session.role });
});
