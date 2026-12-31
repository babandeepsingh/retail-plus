import type { Metadata } from "next";
import Link from "next/link";
import { requireSession } from "@/lib/auth";
import { AUDIT_PAGE, listAudit } from "@/lib/shop";

export const metadata: Metadata = { title: "Activity" };

const time = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const LABELS: Record<string, string> = {
  name: "Name", address: "Address", city: "City", pincode: "PIN code", stateCode: "State code", phone: "Phone", email: "Email",
  registrationType: "GST registration", gstin: "GSTIN", bankName: "Bank", bankAccountName: "Account holder",
  bankAccountNumber: "Account number", bankIfsc: "IFSC", logo: "Logo", active: "Active",
};
const show = (v: unknown) => (v === "" || v == null ? "empty" : v === true ? "yes" : v === false ? "no" : String(v));

export default async function Activity({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  await requireSession();
  const before = Number((await searchParams).before);
  const entries = await listAudit(Number.isSafeInteger(before) && before > 0 ? before : undefined);
  return (
    <>
      <h1 className="text-2xl font-bold">Activity</h1>
      <p className="mt-2 text-muted">Who did what, newest first. Entries cannot be edited or deleted.</p>
      <ol className="mt-6 space-y-3">
        {entries.map((e) => (
          <li key={e.id} className="card">
            <p className="wrap-anywhere"><strong>{e.actor}</strong>: {e.action}, {e.subject}</p>
            <time className="text-sm text-muted" dateTime={e.at.toISOString()}>{time.format(e.at)}</time>
            {e.before && (
              <ul className="mt-2 text-sm">
                {Object.keys(e.after ?? {}).map((k) => (
                  <li key={k} className="wrap-anywhere">{LABELS[k] ?? k}: {show(e.before?.[k])} → {show(e.after?.[k])}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      {entries.length === 0 && <p className="card mt-6">Nothing here yet.</p>}
      {entries.length === AUDIT_PAGE && <Link className="btn btn-plain mt-6" href={`/app/activity?before=${entries.at(-1)!.id}`}>Older entries</Link>}
    </>
  );
}
