import Link from "next/link";
import { ArrowRight, FileText, Layers, ScrollText } from "lucide-react";
import { SubjectChapters } from "@/components/SubjectChapters";
import { chapters, formulas, plural, questions } from "@/lib/data";
import { hasSheet } from "@/lib/sheets";

export default function Home() {
  const sections = [
    { href: "/sheets", icon: ScrollText, title: "Formula Sheet", meta: plural(chapters.filter((c) => hasSheet(c.id)).length, "chapter") },
    { href: "/formulas", icon: Layers, title: "Formula Vault", meta: plural(formulas.length, "flashcard") },
    { href: "/questions", icon: FileText, title: "Previous Year Questions", meta: `${questions.filter((q) => !q.specimen).length} from board papers · ${questions.filter((q) => q.specimen).length} from the 2027 specimen` },
  ];
  return (
    <>
      <section className="pb-10 pt-4 sm:pt-10">
        <p className="mb-3 text-sm font-medium text-accent">ICSE Class 10</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Revise smart. Score with ease.</h1>
        <p className="mt-3 text-lg text-muted">Learn your formulas. Master your questions.</p>
      </section>
      <div className="grid gap-3 md:grid-cols-3">
        {sections.map(({ href, icon: Icon, title, meta }) => (
          <Link key={href} href={href} className="card-link group flex! items-center gap-4">
            <Icon size={22} className="shrink-0 text-accent" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{title}</span>
              <span className="block text-sm text-muted">{meta}</span>
            </span>
            <ArrowRight size={18} className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden />
          </Link>
        ))}
      </div>
      <h2 className="mb-4 mt-14 text-xl font-semibold tracking-tight">Subjects</h2>
      <SubjectChapters base="/chapters" />
    </>
  );
}
