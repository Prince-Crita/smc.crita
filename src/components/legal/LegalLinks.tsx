import Link from "next/link";
import { LEGAL_PAGES } from "@/lib/legal/company";

/** One quiet line of links to the public legal pages (sign-in footer, bottom of app screens). */
export function LegalLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Legal" className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs text-[#8896a9] ${className}`}>
      {LEGAL_PAGES.map((p, i) => (
        <span key={p.href} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">·</span>}
          <Link href={p.href} className="hover:text-[#25488e] hover:underline">
            {p.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
