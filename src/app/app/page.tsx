import type { Metadata } from "next";
import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { STATES } from "@/lib/gst";
import { getBusiness, listCounters } from "@/lib/shop";

export const metadata: Metadata = { title: "Overview" };
const TYPES = { regular: "Regular GST", composition: "Composition scheme", unregistered: "Not registered for GST" };

export default async function Overview() {
  const session = await requireSession();
  const [shop, counters] = await Promise.all([getBusiness(), listCounters()]);
  if (!shop)
    return (
      <div className="card max-w-xl">
        <h1 className="text-2xl font-bold">Set up your shop</h1>
        <p className="mt-2 text-muted">Enter the shop&apos;s name, address and GST details. They will appear on every bill.</p>
        {session.role === "owner"
          ? <Link className="btn btn-primary mt-5" href="/app/settings">Enter shop details</Link>
          : <p className="mt-4">The owner has not done this yet.</p>}
      </div>
    );
  return (
    <>
      <h1 className="text-2xl font-bold wrap-anywhere">{shop.name}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <section className="card">
          <h2 className="font-semibold">Shop</h2>
          <p className="mt-2 wrap-anywhere whitespace-pre-line">{shop.address}</p>
          <p>{shop.city} {shop.pincode}, {STATES[shop.stateCode]}</p>
          <p className="mt-3">{TYPES[shop.registrationType]}{shop.gstin && `: ${shop.gstin}`}</p>
        </section>
        <section className="card">
          <h2 className="font-semibold">Active counters</h2>
          <ul className="mt-2 space-y-1">{counters.filter((c) => c.active).map((c) => <li key={c.id}>{c.name}</li>)}</ul>
        </section>
      </div>
      <p className="mt-6 text-muted">Products and billing are being built next.</p>
    </>
  );
}
