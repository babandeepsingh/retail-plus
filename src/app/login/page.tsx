import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm px-4 py-16">
      <Link className="font-semibold text-brand" href="/">Retail Plus</Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">Sign in</h1>
      <LoginForm />
    </main>
  );
}
