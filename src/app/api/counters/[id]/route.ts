import { ApiError, readBody, route } from "@/lib/api";
import { counterChangeSchema } from "@/lib/business";
import { changeCounter } from "@/lib/shop";

export const PATCH = route(async (req, session, ctx) => {
  const { id } = await ctx.params;
  if (!/^\d{1,9}$/.test(id ?? "")) throw new ApiError(404, "This counter does not exist.");
  return Response.json(await changeCounter(Number(id), await readBody(req, counterChangeSchema), session.username));
});
