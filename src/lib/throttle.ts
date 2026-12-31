import { createHmac } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { loginThrottle } from "@/db/schema";
import { getConfig } from "./config";

export const MAX_ATTEMPTS = 10;
export const WINDOW_MINUTES = 15;
const BUCKETS = 1024;

export function bucketFor(req: Request) {
  // Vercel sets this header itself. Self-hosted copies need a proxy that does the same.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHmac("sha256", getConfig().AUTH_SECRET).update(ip).digest().readUInt16BE(0) % BUCKETS;
}

/** Counts the attempt before the password is checked, so parallel guesses cannot slip through. */
export async function countAttempt(bucket: number): Promise<number> {
  const fresh = sql`${loginThrottle.windowStart} < now() - make_interval(mins => ${WINDOW_MINUTES})`;
  const [row] = await db()
    .insert(loginThrottle)
    .values({ bucket, attempts: 1, windowStart: sql`now()` })
    .onConflictDoUpdate({
      target: loginThrottle.bucket,
      set: {
        attempts: sql`case when ${fresh} then 1 else least(${loginThrottle.attempts} + 1, 1000000) end`,
        windowStart: sql`case when ${fresh} then now() else ${loginThrottle.windowStart} end`,
      },
    })
    .returning({ attempts: loginThrottle.attempts });
  return row!.attempts;
}

export const clearAttempts = (bucket: number) => db().delete(loginThrottle).where(eq(loginThrottle.bucket, bucket));
