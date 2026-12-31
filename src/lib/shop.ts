import { and, desc, eq, lt } from "drizzle-orm";
import type { z } from "zod";
import { db, type Tx } from "@/db";
import { auditEntry, business, counter, location } from "@/db/schema";
import { ApiError } from "./api";
import type { businessSchema } from "./business";

type Values = Record<string, unknown>;

export async function writeAudit(tx: Tx, entry: typeof auditEntry.$inferInsert) {
  await tx.insert(auditEntry).values(entry);
}

/** Keeps only the fields that changed. Images are noted, not stored in the log. */
function changes(before: Values, after: Values) {
  const show = (k: string, v: unknown) => (k === "logo" ? (v ? "(image)" : "") : v);
  const keys = Object.keys(after).filter((k) => !["version", "updatedAt", "id"].includes(k) && before[k] !== after[k]);
  const pick = (o: Values) => Object.fromEntries(keys.map((k) => [k, show(k, o[k])]));
  return { changed: keys.length > 0, before: pick(before), after: pick(after) };
}

export const getBusiness = async () => (await db().select().from(business))[0] ?? null;

export async function saveBusiness(input: z.output<typeof businessSchema>, actor: string) {
  const { version, ...values } = input;
  const stale = () => new ApiError(409, "These details were changed in another window. Reload the page and try again.");
  return db().transaction(async (tx) => {
    if (version === 0) {
      const [created] = await tx.insert(business).values(values).onConflictDoNothing().returning();
      if (!created) throw stale();
      const [main] = await tx.insert(location).values({ name: "Main shop" }).returning();
      await tx.insert(counter).values({ locationId: main!.id, name: "Counter 1" });
      await writeAudit(tx, { actor, action: "Set up shop", subject: "Shop details", after: changes({}, values).after });
      return created;
    }
    const [old] = await tx.select().from(business).for("update");
    if (!old || old.version !== version) throw stale();
    const diff = changes(old, values);
    if (!diff.changed) return old;
    const [saved] = await tx.update(business).set({ ...values, version: version + 1, updatedAt: new Date() }).returning();
    await writeAudit(tx, { actor, action: "Changed", subject: "Shop details", before: diff.before, after: diff.after });
    return saved!;
  });
}

export const listCounters = () => db().select().from(counter).orderBy(counter.id);

const nameTaken = (e: unknown): never => {
  const cause = (e as { cause?: { code?: string } }).cause;
  if (cause?.code === "23505") throw new ApiError(409, "Another counter has this name.", { name: "Choose a different name." });
  throw e;
};

export function addCounter(name: string, actor: string) {
  return db()
    .transaction(async (tx) => {
      const [main] = await tx.select().from(location).orderBy(location.id).limit(1).for("update");
      if (!main) throw new ApiError(409, "Save the shop details first.");
      const [created] = await tx.insert(counter).values({ locationId: main.id, name }).returning();
      await writeAudit(tx, { actor, action: "Added", subject: `Counter: ${name}`, after: { name } });
      return created!;
    })
    .catch(nameTaken);
}

export function changeCounter(id: number, change: { name?: string; active?: boolean }, actor: string) {
  return db()
    .transaction(async (tx) => {
      // Locking the location makes two simultaneous switch-offs wait for each other.
      const [main] = await tx.select().from(location).orderBy(location.id).limit(1).for("update");
      const all = main ? await tx.select().from(counter).where(eq(counter.locationId, main.id)) : [];
      const old = all.find((c) => c.id === id);
      if (!old) throw new ApiError(404, "This counter does not exist.");
      if (change.active === false && old.active && all.filter((c) => c.active).length === 1)
        throw new ApiError(409, "At least one counter must stay active.");
      const diff = changes(old, { ...old, ...change });
      if (!diff.changed) return old;
      const [saved] = await tx.update(counter).set(change).where(eq(counter.id, id)).returning();
      await writeAudit(tx, { actor, action: "Changed", subject: `Counter: ${old.name}`, before: diff.before, after: diff.after });
      return saved!;
    })
    .catch(nameTaken);
}

export const AUDIT_PAGE = 50;

/** Newest first. Pass the last id seen to get older entries. */
export const listAudit = (before?: number) =>
  db()
    .select()
    .from(auditEntry)
    .where(and(before ? lt(auditEntry.id, before) : undefined))
    .orderBy(desc(auditEntry.id))
    .limit(AUDIT_PAGE);
