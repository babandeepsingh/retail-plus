import { getConfig } from "@/lib/config";
import { createToken, SESSION_COOKIE, type Role } from "@/lib/session";

export type Handler = (req: Request, ctx: { params: Promise<Record<string, string>> }) => Promise<Response>;

export function request(method: string, path: string, opts: { as?: Role; body?: unknown; origin?: string | null; ip?: string } = {}) {
  const headers = new Headers({ host: "shop.test", "x-forwarded-for": opts.ip ?? "10.0.0.1" });
  if (opts.as) headers.set("cookie", `${SESSION_COOKIE}=${createToken(getConfig(), opts.as)}`);
  if (opts.origin !== null) headers.set("origin", opts.origin ?? "http://shop.test");
  const hasBody = !["GET", "HEAD"].includes(method);
  return new Request(`http://shop.test${path}`, { method, headers, body: hasBody ? JSON.stringify(opts.body ?? {}) : undefined });
}
export const ctx = (params: Record<string, string> = {}) => ({ params: Promise.resolve(params) });

export const SHOP = {
  name: "Test Stores", address: "1 Market Road", city: "Kochi", pincode: "682016", stateCode: "32", phone: "+91 98765 43210",
  email: "", registrationType: "unregistered", gstin: "", bankName: "", bankAccountName: "", bankAccountNumber: "", bankIfsc: "",
  logo: "", version: 0,
};
