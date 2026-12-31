import { ZodError, type z } from "zod";
import { ConfigError, getConfig } from "./config";
import { readToken, SESSION_COOKIE, type Session } from "./session";

/** An error whose message is safe and useful to show to the user. */
export class ApiError extends Error {
  constructor(public status: number, message: string, public fields?: Record<string, string>) {
    super(message);
  }
}

const MAX_BODY = 400_000;

function cookie(req: Request, name: string) {
  const pairs = (req.headers.get("cookie") ?? "").split(";").map((p) => p.trim());
  return pairs.find((p) => p.startsWith(`${name}=`))?.slice(name.length + 1);
}

/** Refuses changes sent from another website using the visitor's cookie. */
function checkOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host") ?? new URL(req.url).host;
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host)
    throw new ApiError(403, "This request did not come from the app.");
}

export async function readBody<S extends z.ZodType>(req: Request, schema: S): Promise<z.output<S>> {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) throw new ApiError(413, "The request is too large.");
  const text = await req.text();
  if (text.length > MAX_BODY) throw new ApiError(413, "The request is too large.");
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new ApiError(400, "The request is not valid.");
  }
  return schema.parse(json);
}

export function errorResponse(e: unknown): Response {
  if (e instanceof ApiError) return Response.json({ error: e.message, fields: e.fields }, { status: e.status });
  if (e instanceof ZodError) {
    const fields: Record<string, string> = {};
    for (const i of e.issues) fields[i.path.join(".")] ??= i.message;
    return Response.json({ error: "Please correct the highlighted fields.", fields }, { status: 422 });
  }
  if (e instanceof ConfigError) {
    console.error(e.message);
    return Response.json({ error: `Setup is not finished. ${e.message}` }, { status: 503 });
  }
  console.error(e);
  return Response.json({ error: "Something went wrong. Nothing was saved. Please try again." }, { status: 500 });
}

type Context = { params: Promise<Record<string, string>> };
type Handler<S> = (req: Request, session: S, ctx: Context) => Promise<Response>;

const isWrite = (req: Request) => !["GET", "HEAD"].includes(req.method);

/** For the few endpoints that work without signing in. */
export const publicRoute = (handler: Handler<null>) => async (req: Request, ctx: Context) => {
  try {
    if (isWrite(req)) checkOrigin(req);
    return await handler(req, null, ctx);
  } catch (e) {
    return errorResponse(e);
  }
};

/** For everything else. Requires sign-in, and the owner login for any change, before the handler runs. */
export const route = (handler: Handler<Session>) => async (req: Request, ctx: Context) => {
  try {
    const session = readToken(getConfig(), cookie(req, SESSION_COOKIE));
    if (!session) throw new ApiError(401, "Please sign in.");
    if (isWrite(req)) {
      checkOrigin(req);
      if (session.role !== "owner") throw new ApiError(403, "This login can only view. Nothing was changed.");
    }
    return await handler(req, session, ctx);
  } catch (e) {
    return errorResponse(e);
  }
};
