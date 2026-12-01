import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/utils/asset-path";
import { LEGAL, LEGAL_PAGES } from "@/lib/legal/company";

// ─── Public legal pages ──────────────────────────────────────────────────────
// Server-rendered, readable without JavaScript and without signing in (the
// paths are listed in proxy.ts PUBLIC_PATHS). Uses the login page's palette
// and card so the pages look like the rest of the app.

/** A value the company has not provided yet — shown as an explicit notice, never as real data. */
export function Pending({ what }: { what: string }) {
  return (
    <span className="inline rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-amber-800 text-[0.85em] font-medium">
      [To be provided by {LEGAL.serviceName}: {what}]
    </span>
  );
}

/** The value if the company has provided it, otherwise a Pending notice. */
export function Fact({ value, what }: { value: string | null; what: string }) {
  return value ? <>{value}</> : <Pending what={what} />;
}

export function PhoneLink() {
  return (
    <a href={`tel:${LEGAL.contactPhone.replace(/\s/g, "")}`} className="text-[#25488e] font-semibold hover:underline">
      {LEGAL.contactPhone}
    </a>
  );
}

export function WebsiteLink() {
  return (
    <a href={LEGAL.website} className="text-[#25488e] font-semibold hover:underline">
      {LEGAL.website.replace(/^https:\/\//, "")}
    </a>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} className="text-lg font-bold text-[#0f1829] mt-8 mb-3 scroll-mt-6">{children}</h2>;
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold text-[#0f1829] mt-5 mb-2">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-[#4a5568] leading-relaxed mb-3">{children}</p>;
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4a5568] leading-relaxed mb-3">{children}</ul>;
}

export function LegalShell({
  title,
  current,
  children,
}: {
  title: string;
  current: (typeof LEGAL_PAGES)[number]["href"];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f8f9fc]">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <Image
            src={assetPath("/logo.png")}
            alt={LEGAL.brandName}
            width={600}
            height={200}
            className="object-contain h-10 w-auto"
            priority
          />
          <Link href="/login" className="text-xs font-semibold text-[#25488e] hover:underline whitespace-nowrap">
            Go to sign in
          </Link>
        </div>

        <nav aria-label="Legal pages" className="flex flex-wrap gap-2 mb-5">
          {LEGAL_PAGES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={p.href === current ? "page" : undefined}
              className={
                p.href === current
                  ? "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#25488e] text-white"
                  : "px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#e2e7f0] text-[#4a5568] hover:text-[#25488e]"
              }
            >
              {p.label}
            </Link>
          ))}
        </nav>

        <main className="bg-white rounded-2xl border border-[#e2e7f0] shadow-sm p-5 sm:p-8">
          <h1 className="text-2xl font-bold text-[#0f1829]">{title}</h1>
          <p className="text-xs text-[#8896a9] mt-1.5">
            {LEGAL.appName} · {LEGAL.serviceName} ({LEGAL.brandName})
          </p>
          <p className="text-xs text-[#8896a9] mt-1">
            Last updated: {LEGAL.lastUpdated} · Effective date: <Fact value={LEGAL.effectiveDate} what="effective date" />
          </p>
          <div className="mt-6">{children}</div>
        </main>

        <p className="text-center text-xs text-[#8896a9] mt-6">
          &copy; 2026 {LEGAL.serviceName}. All rights reserved.
        </p>
      </div>
    </div>
  );
}
