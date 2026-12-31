"use client";

import { useState } from "react";
import { send } from "@/lib/send";

export function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const r = await send("POST", "/api/auth/login", { username: form.get("username"), password: form.get("password") });
    // A full page load makes sure nothing from the signed-out view is reused.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (r.ok) return window.location.assign("/app");
    setError(r.error);
    setBusy(false);
  }

  return (
    <form className="card space-y-4" method="post" onSubmit={submit}>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Username</span>
        <input className="field" name="username" autoComplete="username" autoCapitalize="none" required />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Password</span>
        <input className="field" name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && <p className="text-sm text-danger" role="alert">{error}</p>}
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
