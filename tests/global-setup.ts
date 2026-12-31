import { execFileSync } from "node:child_process";
import pg from "pg";

/** Builds a throwaway database with the real migrations and the limited app login. */
export default async function setup() {
  const base = process.env.TEST_DATABASE_ADMIN_URL;
  if (!base) throw new Error("Set TEST_DATABASE_ADMIN_URL to a local Postgres superuser address. See docs/install.md.");
  const admin = new pg.Client({ connectionString: base });
  await admin.connect();
  await admin.query("drop database if exists retail_plus_test with (force)");
  await admin.query("create database retail_plus_test");
  await admin.query("do $$ begin create role retail_test_app login; exception when duplicate_object then null; end $$");
  await admin.query("alter role retail_test_app password 'test-only'");
  await admin.end();

  const adminUrl = new URL(base);
  adminUrl.pathname = "/retail_plus_test";
  const appUrl = new URL(adminUrl);
  appUrl.username = "retail_test_app";
  appUrl.password = "test-only";
  Object.assign(process.env, {
    DATABASE_URL: appUrl.href, DATABASE_ADMIN_URL: adminUrl.href, AUTH_SECRET: "t".repeat(40),
    OWNER_USERNAME: "owner", OWNER_PASSWORD: "owner-password-1", VIEWER_USERNAME: "viewer", VIEWER_PASSWORD: "viewer-password-1",
    APP_URL: "http://shop.test",
  });
  execFileSync("node", ["scripts/migrate.mjs"], { env: process.env, stdio: "pipe" });
}
