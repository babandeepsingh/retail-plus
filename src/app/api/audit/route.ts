import { route } from "@/lib/api";
import { listAudit } from "@/lib/shop";

export const GET = route(async (req) => {
  const before = Number(new URL(req.url).searchParams.get("before"));
  return Response.json(await listAudit(Number.isSafeInteger(before) && before > 0 ? before : undefined));
});
