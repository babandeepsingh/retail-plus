import type { Metadata } from "next";
import { requireSession } from "@/lib/auth";
import { STATES } from "@/lib/gst";
import { getBusiness, listCounters } from "@/lib/shop";
import { Counters } from "./counters";
import { ShopForm } from "./shop-form";

export const metadata: Metadata = { title: "Settings" };

export default async function Settings() {
  const session = await requireSession();
  const [shop, counters] = await Promise.all([getBusiness(), listCounters()]);
  const states = Object.entries(STATES).sort((a, b) => a[1].localeCompare(b[1]));
  const readOnly = session.role !== "owner";
  return (
    <>
      <h1 className="text-2xl font-bold">Settings</h1>
      {readOnly && <p className="mt-2 text-muted">This login can only view.</p>}
      <ShopForm shop={shop} states={states} readOnly={readOnly} />
      {shop && <Counters initial={counters} readOnly={readOnly} />}
    </>
  );
}
