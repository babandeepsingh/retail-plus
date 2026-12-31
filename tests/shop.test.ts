import pg from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { GET as audit } from "@/app/api/audit/route";
import { GET as readShop, PUT as saveShop } from "@/app/api/business/route";
import { PATCH as changeCounter } from "@/app/api/counters/[id]/route";
import { GET as counters, POST as addCounter } from "@/app/api/counters/route";
import { ctx, request, SHOP } from "./helpers";

const admin = new pg.Client({ connectionString: process.env.DATABASE_ADMIN_URL });
beforeAll(() => admin.connect());
afterAll(() => admin.end());
beforeEach(async () => {
  await admin.query("alter table audit_entry disable trigger user");
  await admin.query("truncate business, location, counter, audit_entry, login_throttle restart identity");
  await admin.query("alter table audit_entry enable trigger user");
});

const put = (body: unknown) => saveShop(request("PUT", "/api/business", { as: "owner", body }), ctx());
const patch = (id: number, body: unknown) => changeCounter(request("PATCH", `/api/counters/${id}`, { as: "owner", body }), ctx({ id: String(id) }));
const list = async (h: typeof audit) => (await h(request("GET", "/x", { as: "owner" }), ctx())).json();

describe("Shop setup (001, story 1)", () => {
  it("creates the shop with one location and counter", async () => {
    expect((await put(SHOP)).status).toBe(200);
    expect(await list(counters)).toMatchObject([{ name: "Counter 1", active: true }]);
    expect(await list(readShop)).toMatchObject({ name: "Test Stores", version: 1 });
  });

  it("names the problem with a wrong GSTIN and saves nothing", async () => {
    const r = await put({ ...SHOP, registrationType: "regular", stateCode: "27", gstin: "27AAPFU0939F1ZX" });
    expect(r.status).toBe(422);
    expect((await r.json()).fields.gstin).toMatch(/last character/);
    expect(await list(readShop)).toBeNull();
  });

  it("creates only one shop when setup is sent twice at once", async () => {
    const codes = (await Promise.all([put(SHOP), put(SHOP)])).map((r) => r.status).sort();
    expect(codes).toEqual([200, 409]);
    expect(await list(counters)).toHaveLength(1);
  });

  it("refuses to overwrite a newer version", async () => {
    await put(SHOP);
    const both = await Promise.all([put({ ...SHOP, version: 1, name: "A" }), put({ ...SHOP, version: 1, name: "B" })]);
    expect(both.map((r) => r.status).sort()).toEqual([200, 409]);
  });

  it("refuses a file that only claims to be an image", async () => {
    const logo = `data:image/png;base64,${Buffer.from("<script>").toString("base64")}`;
    expect((await put({ ...SHOP, logo })).status).toBe(422);
  });
});

describe("Counters (SET-03)", () => {
  beforeEach(async () => void (await put(SHOP)));
  it("refuses a duplicate name, ignoring case", async () => {
    const r = await addCounter(request("POST", "/api/counters", { as: "owner", body: { name: "COUNTER 1" } }), ctx());
    expect(r.status).toBe(409);
  });
  it("keeps at least one active, even when two are switched off at once", async () => {
    await addCounter(request("POST", "/api/counters", { as: "owner", body: { name: "Counter 2" } }), ctx());
    const codes = (await Promise.all([patch(1, { active: false }), patch(2, { active: false })])).map((r) => r.status).sort();
    expect(codes).toEqual([200, 409]);
  });
  it("answers 404 for an unknown counter", async () => expect((await patch(99, { name: "X" })).status).toBe(404));
});

describe("Activity log (SET-09)", () => {
  it("records only what changed, with old and new values", async () => {
    await put(SHOP);
    await put({ ...SHOP, version: 1, city: "Kottayam" });
    await put({ ...SHOP, version: 2, city: "Kottayam" });
    const entries = await list(audit);
    expect(entries).toHaveLength(2);
    expect(entries[0]).toMatchObject({ actor: "owner", before: { city: "Kochi" }, after: { city: "Kottayam" } });
  });
  it("cannot be changed by the app login, nor by the database owner", async () => {
    await put(SHOP);
    const app = new pg.Client({ connectionString: process.env.DATABASE_URL });
    await app.connect();
    await expect(app.query("delete from audit_entry")).rejects.toThrow(/permission denied/);
    await expect(app.query("update audit_entry set actor = 'x'")).rejects.toThrow(/permission denied/);
    await app.end();
    for (const q of ["update audit_entry set actor = 'x'", "delete from audit_entry", "truncate audit_entry"])
      await expect(admin.query(q)).rejects.toThrow(/append-only/);
  });
});
