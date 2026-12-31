import { readBody, route } from "@/lib/api";
import { counterSchema } from "@/lib/business";
import { addCounter, listCounters } from "@/lib/shop";

export const GET = route(async () => Response.json(await listCounters()));

export const POST = route(async (req, session) => {
  const { name } = await readBody(req, counterSchema);
  return Response.json(await addCounter(name, session.username), { status: 201 });
});
