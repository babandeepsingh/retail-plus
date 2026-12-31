import pg from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const jar = vi.hoisted(() => ({ set: vi.fn(), delete: vi.fn() }));
vi.mock("next/headers", () => ({ cookies: async () => jar }));

import { POST as login } from "@/app/api/auth/login/route";
import { ConfigError, getConfig } from "@/lib/config";
import { gstinProblem } from "@/lib/gst";
import { checkCredentials, createToken, readToken, SESSION_SECONDS } from "@/lib/session";
import { ctx, request } from "./helpers";

const admin = new pg.Client({ connectionString: process.env.DATABASE_ADMIN_URL });
beforeAll(() => admin.connect());
afterAll(() => admin.end());
beforeEach(async () => {
  jar.set.mockClear();
  await admin.query("truncate login_throttle");
});
const attempt = (username: string, password: string, ip?: string) =>
  login(request("POST", "/api/auth/login", { body: { username, password }, ip }), ctx());

describe("Sign-in (SET-15, SET-10)", () => {
  it("accepts the right password and sets a protected cookie", async () => {
    expect((await attempt("owner", "owner-password-1")).status).toBe(200);
    expect(jar.set.mock.calls[0]![2]).toMatchObject({ httpOnly: true, sameSite: "lax" });
  });
  it("refuses wrong and mixed-up logins", async () => {
    for (const [u, p] of [["owner", "wrong"], ["nobody", "owner-password-1"], ["owner", "viewer-password-1"], ["", ""]] as const)
      expect((await attempt(u, p)).status).toBe(401);
    expect(jar.set).not.toHaveBeenCalled();
  });
  it("blocks a flood of guesses, even the right one, but not other visitors", async () => {
    const codes = (await Promise.all(Array.from({ length: 15 }, () => attempt("owner", "guess")))).map((r) => r.status);
    expect(codes.filter((c) => c === 401)).toHaveLength(10);
    expect((await attempt("owner", "owner-password-1")).status).toBe(429);
    expect((await attempt("owner", "owner-password-1", "10.9.9.9")).status).toBe(200);
  });
  it("allows sign-in again after the wait", async () => {
    await Promise.all(Array.from({ length: 11 }, () => attempt("owner", "guess")));
    await admin.query("update login_throttle set window_start = now() - interval '16 minutes'");
    expect((await attempt("owner", "owner-password-1")).status).toBe(200);
  });
});

describe("Sessions (SET-16)", () => {
  const c = getConfig();
  it("expire, and cannot be forged or promoted", () => {
    const t = createToken(c, "viewer", 0);
    expect(readToken(c, t, 1000)).toMatchObject({ role: "viewer" });
    expect(readToken(c, t, SESSION_SECONDS * 1000)).toBeNull();
    expect(readToken(c, t.replace("viewer", "owner"), 1000)).toBeNull();
    expect(readToken(c, undefined)).toBeNull();
  });
  it("end when the password changes or the viewer login is removed", () => {
    expect(readToken({ ...c, OWNER_PASSWORD: "another-password" }, createToken(c, "owner"))).toBeNull();
    const off = { ...c, VIEWER_USERNAME: "", VIEWER_PASSWORD: "" };
    expect(readToken(off, createToken(off, "viewer"))).toBeNull();
    expect(checkCredentials(off, "", "")).toBeNull();
  });
});

describe("Settings", () => {
  it("name what is missing without showing values", () => {
    vi.stubEnv("OWNER_PASSWORD", "short-one");
    vi.stubEnv("AUTH_SECRET", "");
    try {
      getConfig();
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(ConfigError);
      expect((e as Error).message).toMatch(/AUTH_SECRET is missing/);
      expect((e as Error).message).toMatch(/OWNER_PASSWORD must have at least 12/);
      expect((e as Error).message).not.toContain("short-one");
    } finally {
      vi.unstubAllEnvs();
    }
  });
});

describe("GSTIN (TAX-07)", () => {
  it("accepts a valid number and explains each fault", () => {
    expect(gstinProblem("27AAPFU0939F1ZV", "27")).toBeNull();
    expect(gstinProblem("27AAPFU0939F1ZV", "32")).toMatch(/Maharashtra/);
    expect(gstinProblem("27AAPFU0939F1Z")).toMatch(/15/);
    expect(gstinProblem("27AAPFU09391FZV")).toMatch(/format/);
  });
});
