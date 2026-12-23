"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pi } from "lucide-react";

const links = [
  { href: "/chapters", label: "Chapters" },
  { href: "/formulas", label: "Formulas", full: "Formula Vault" },
  { href: "/questions", label: "Questions" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="no-print border-b border-line bg-surface">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-sage text-white">
            <Pi size={20} aria-hidden />
          </span>
          <span className="hidden text-lg sm:inline">ICSE at Ease</span>
        </Link>
        <nav className="flex gap-1 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 ${path.startsWith(link.href) ? "bg-sage-soft font-medium text-sage-dark" : "text-muted hover:text-ink"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
