import { cookies } from "next/headers";
import { publicRoute } from "@/lib/api";
import { SESSION_COOKIE } from "@/lib/session";

export const POST = publicRoute(async () => {
  (await cookies()).delete(SESSION_COOKIE);
  return Response.json({ ok: true });
});
