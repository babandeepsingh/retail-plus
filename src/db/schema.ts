import { sql } from "drizzle-orm";
import { bigint, boolean, check, index, integer, jsonb, pgEnum, pgTable, smallint, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const registrationType = pgEnum("registration_type", ["regular", "composition", "unregistered"]);

/** One database holds one business, so this table has at most one row. */
export const business = pgTable(
  "business",
  {
    id: smallint().primaryKey().default(1),
    name: text().notNull(),
    address: text().notNull(),
    city: text().notNull(),
    pincode: text().notNull(),
    stateCode: text("state_code").notNull(),
    phone: text().notNull(),
    email: text().notNull().default(""),
    registrationType: registrationType("registration_type").notNull(),
    gstin: text().notNull().default(""),
    bankName: text("bank_name").notNull().default(""),
    bankAccountName: text("bank_account_name").notNull().default(""),
    bankAccountNumber: text("bank_account_number").notNull().default(""),
    bankIfsc: text("bank_ifsc").notNull().default(""),
    /** Small PNG, JPEG or WebP as a data URL. */
    logo: text().notNull().default(""),
    /** Rises on every save, so one tab cannot silently overwrite another. */
    version: integer().notNull().default(1),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    check("business_single_row", sql`${t.id} = 1`),
    check("business_gstin_matches_type", sql`(${t.registrationType} = 'unregistered') = (${t.gstin} = '')`),
  ],
);

export const location = pgTable("location", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  active: boolean().notNull().default(true),
});

export const counter = pgTable(
  "counter",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    locationId: integer("location_id").notNull().references(() => location.id),
    name: text().notNull(),
    active: boolean().notNull().default(true),
  },
  (t) => [uniqueIndex("counter_name_unique").on(t.locationId, sql`lower(${t.name})`)],
);

/** Append-only. A database trigger refuses updates and deletes. */
export const auditEntry = pgTable(
  "audit_entry",
  {
    id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    at: timestamp({ withTimezone: true }).notNull().defaultNow(),
    actor: text().notNull(),
    action: text().notNull(),
    subject: text().notNull(),
    before: jsonb().$type<Record<string, unknown>>(),
    after: jsonb().$type<Record<string, unknown>>(),
  },
  (t) => [index("audit_entry_at").on(t.at)],
);

/** Visitors are hashed into a fixed number of buckets, so strangers cannot grow this table. */
export const loginThrottle = pgTable("login_throttle", {
  bucket: smallint().primaryKey(),
  attempts: integer().notNull(),
  windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
});
