"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">This page could not load</h1>
      <p className="mt-3 text-muted">Check your internet connection and try again. If it keeps happening, ask whoever set up this copy to check its settings.</p>
      <button className="btn btn-primary mt-6" onClick={reset}>Try again</button>
    </main>
  );
}
