import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = { title: string; subtitle?: string; back?: { href: string; label: string } };

export function PageHeading({ title, subtitle, back }: Props) {
  return (
    <div className="mb-8">
      {back && (
        <Link href={back.href} className="no-print mb-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
          <ArrowLeft size={15} aria-hidden /> {back.label}
        </Link>
      )}
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
    </div>
  );
}
