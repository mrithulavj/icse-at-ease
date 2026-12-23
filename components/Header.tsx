"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pi } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/chapters", label: "Subjects" },
  { href: "/sheets", label: "Sheet", full: "Formula Sheet" },
  { href: "/formulas", label: "Vault", full: "Formula Vault" },
  { href: "/questions", label: "Questions" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="no-print sticky top-0 z-10 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-paper">
            <Pi size={18} aria-hidden />
          </span>
          <span className="hidden text-lg sm:inline">ICSE at Ease</span>
        </Link>
        <div className="flex items-center gap-1">
          <nav className="flex text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-2 py-1.5 sm:px-3.5 ${path.startsWith(link.href) ? "bg-accent-soft font-medium text-accent-strong" : "text-muted hover:text-ink"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
