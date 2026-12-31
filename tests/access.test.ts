import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ctx, request, type Handler } from "./helpers";

// Adding an endpoint here makes it public. Think twice.
const PUBLIC = ["auth/login", "auth/logout"];
const API = path.resolve("src/app/api");
const find = (dir: string, name: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => path.basename(f) === name).map((f) => path.dirname(f));

describe("OSS-02, OSS-04: every endpoint is protected", () => {
  const routes = find(API, "route.ts");
  it("finds the endpoints", () => expect(routes.length).toBeGreaterThanOrEqual(6));

  for (const r of routes.filter((r) => !PUBLIC.includes(r))) {
    it(r, async () => {
      const mod = (await import(path.join(API, r, "route.ts"))) as Record<string, Handler>;
      const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"].filter((m) => mod[m]);
      expect(methods.length).toBeGreaterThan(0);
      for (const m of methods) {
        expect((await mod[m]!(request(m, `/api/${r}`), ctx({ id: "1" }))).status, `${m} signed out`).toBe(401);
        if (m === "GET") continue;
        expect((await mod[m]!(request(m, `/api/${r}`, { as: "viewer" }), ctx({ id: "1" }))).status, `${m} viewer`).toBe(403);
        for (const origin of ["https://evil.test", null])
          expect((await mod[m]!(request(m, `/api/${r}`, { as: "owner", origin }), ctx({ id: "1" }))).status, `${m} from ${origin}`).toBe(403);
      }
    });
  }

  it("every signed-in page checks the session itself", () => {
    const pages = find(path.resolve("src/app/app"), "page.tsx");
    expect(pages.length).toBeGreaterThanOrEqual(3);
    for (const p of pages) expect(readFileSync(path.resolve("src/app/app", p, "page.tsx"), "utf8"), p).toContain("await requireSession()");
  });
});
