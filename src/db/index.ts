import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getConfig } from "@/lib/config";
import * as schema from "./schema";

export type Db = NodePgDatabase<typeof schema>;
export type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

const store = globalThis as typeof globalThis & { retailPool?: Pool; retailDb?: Db };

/** Opened on first use, so building the app needs no database. */
export function db(): Db {
  if (!store.retailDb) {
    store.retailPool = new Pool({
      connectionString: getConfig().DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000,
    });
    store.retailPool.on("error", (e) => console.error("Idle database connection failed:", e.message));
    store.retailDb = drizzle(store.retailPool, { schema });
  }
  return store.retailDb;
}
