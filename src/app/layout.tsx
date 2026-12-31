import type { Metadata, Viewport } from "next";
import { getPublicConfig } from "@/lib/config";
import "./globals.css";

// Settings are read when a page is opened, so one build works for every copy.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return {
    title: { default: "Retail Plus", template: "%s | Retail Plus" },
    description: "Free, open-source billing, stock and GST software for Indian shops.",
    robots: getPublicConfig().DEMO_MODE ? { index: false, follow: false } : undefined,
  };
}
export const viewport: Viewport = { themeColor: "#0b6b4a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { DEMO_MODE, SOURCE_URL } = getPublicConfig();
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        {DEMO_MODE && (
          <p className="bg-amber-100 px-4 py-2 text-center text-sm text-amber-950">
            Demo copy. Do not enter real customer or business data.
          </p>
        )}
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-line px-4 py-4 text-center text-sm text-muted">
          Retail Plus is free software under AGPL-3.0.{" "}
          <a className="underline" href={SOURCE_URL}>Source code</a>
        </footer>
      </body>
    </html>
  );
}
