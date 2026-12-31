import Link from "next/link";
import { getPublicConfig } from "@/lib/config";

const READY = ["Shop details with GSTIN checking", "Billing counters", "Activity log that cannot be edited"];
const NEXT = ["Products, units and tax rates", "Fast barcode billing", "UPI, cash and card payments", "Stock and purchases", "Customer credit (udhaar)", "GST and sales reports"];

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section className="card">
    <h2 className="font-semibold">{title}</h2>
    <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-brand">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  </section>
);

export default function Home() {
  const { SOURCE_URL, CONTACT_EMAIL } = getPublicConfig();
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:py-20">
      <p className="font-semibold text-brand">Retail Plus</p>
      <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        Free billing and stock software for Indian shops
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        Open source, with no paid plans or locked features. It runs in your browser, and each shop has its own private database.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/login">Sign in</Link>
        <a className="btn btn-plain" href={SOURCE_URL}>View the source code</a>
        {CONTACT_EMAIL && (
          <a className="btn btn-plain" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Retail Plus customisation")}`}>
            Request customisation
          </a>
        )}
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        <List title="Working now" items={READY} />
        <List title="Being built" items={NEXT} />
      </div>
    </main>
  );
}
