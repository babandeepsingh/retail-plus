import { readBody, route } from "@/lib/api";
import { businessSchema } from "@/lib/business";
import { getBusiness, saveBusiness } from "@/lib/shop";

export const GET = route(async () => Response.json(await getBusiness()));

export const PUT = route(async (req, session) =>
  Response.json(await saveBusiness(await readBody(req, businessSchema), session.username)),
);
