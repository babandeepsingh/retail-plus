"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { send } from "@/lib/send";

type Counter = { id: number; name: string; active: boolean };

export function Counters({ initial, readOnly }: { initial: Counter[]; readOnly: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(method: string, url: string, body: unknown) {
    setBusy(true);
    const r = await send(method, url, body);
    setBusy(false);
    setError(r.ok ? "" : r.error);
    if (r.ok) router.refresh();
    return r.ok;
  }

  return (
    <section className="card mt-8">
      <h2 className="text-lg font-semibold">Billing counters</h2>
      <ul className="mt-3 divide-y divide-line">
        {initial.map((c) => (
          <li key={c.id} className="flex min-h-14 flex-wrap items-center gap-3 py-2">
            <span className={`min-w-0 flex-1 wrap-anywhere ${c.active ? "" : "text-muted"}`}>{c.name}{!c.active && " (off)"}</span>
            {!readOnly && (
              <>
                <button className="btn btn-plain" disabled={busy} aria-label={`Rename ${c.name}`} onClick={() => {
                  const next = window.prompt("Counter name", c.name)?.trim();
                  if (next && next !== c.name) void run("PATCH", `/api/counters/${c.id}`, { name: next });
                }}>Rename</button>
                <button className="btn btn-plain" disabled={busy} aria-label={`Turn ${c.active ? "off" : "on"} ${c.name}`}
                  onClick={() => void run("PATCH", `/api/counters/${c.id}`, { active: !c.active })}>
                  {c.active ? "Turn off" : "Turn on"}
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      {!readOnly && (
        <form className="mt-4 flex flex-wrap gap-3" onSubmit={async (e) => {
          e.preventDefault();
          if (await run("POST", "/api/counters", { name })) setName("");
        }}>
          <input className="field max-w-xs" aria-label="New counter name" placeholder="Counter 2" value={name} maxLength={40} required onChange={(e) => setName(e.target.value)} />
          <button className="btn btn-plain" disabled={busy}>Add counter</button>
        </form>
      )}
      {error && <p className="mt-3 text-sm text-danger" role="alert">{error}</p>}
    </section>
  );
}
