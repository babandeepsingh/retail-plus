// Applies database migrations, then limits what the app's own login may do.
import { existsSync } from "node:fs";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

// Vercel previews must not touch the live database.
if (process.argv.includes("--if-production") && process.env.VERCEL_ENV !== "production") {
  console.log("Not a production build. Migrations skipped.");
  process.exit(0);
}
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const adminUrl = process.env.DATABASE_ADMIN_URL;
const appUrl = process.env.DATABASE_URL;
if (!adminUrl || !appUrl) {
  console.error("DATABASE_ADMIN_URL and DATABASE_URL must both be set.");
  process.exit(1);
}

const client = new pg.Client({ connectionString: adminUrl, connectionTimeoutMillis: 20_000 });
await client.connect();
try {
  // Two deployments at once take turns.
  await client.query("select pg_advisory_lock(727001)");
  await migrate(drizzle(client), { migrationsFolder: "drizzle" });

  const appRole = decodeURIComponent(new URL(appUrl).username);
  if (appRole !== decodeURIComponent(new URL(adminUrl).username)) {
    const role = client.escapeIdentifier(appRole);
    await client.query(`grant usage on schema public to ${role}`);
    await client.query(`grant select, insert, update, delete on all tables in schema public to ${role}`);
    await client.query(`revoke update, delete, truncate on audit_entry from ${role}`);
  } else {
    console.warn("Warning: the app uses the database owner login. A limited login is safer. See docs/install.md.");
  }
  console.log("Database is up to date.");
} finally {
  await client.end();
}
