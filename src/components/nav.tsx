"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { send } from "@/lib/send";

const LINKS = [["/app", "Overview"], ["/app/settings", "Settings"], ["/app/activity", "Activity"]] as const;

export function Nav({ username, viewer }: { username: string; viewer: boolean }) {
  const path = usePathname();
  const [error, setError] = useState("");
  async function signOut() {
    const r = await send("POST", "/api/auth/logout");
    // A full page load clears everything the signed-in view had loaded.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (r.ok) window.location.assign("/login");
    else setError(r.error);
  }
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-6 px-4 py-2">
        <span className="font-semibold text-brand">Retail Plus</span>
        <nav className="order-last flex w-full gap-1 sm:order-none sm:w-auto" aria-label="Main">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="flex min-h-11 items-center rounded-lg px-3 text-muted hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-brand">
              {label}
            </Link>
          ))}
        </nav>
        <span className="ml-auto text-sm text-muted">{username}{viewer && " (view only)"}</span>
        <button className="btn btn-plain" onClick={signOut}>Sign out</button>
      </div>
      {error && <p className="px-4 pb-2 text-center text-sm text-danger" role="alert">{error}</p>}
    </header>
  );
}
