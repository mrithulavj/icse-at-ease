import Link from "next/link";
import { ArrowRight, FileText, Layers } from "lucide-react";
import { ChapterGrid } from "@/components/ChapterGrid";
import { formulas, plural, questions } from "@/lib/data";

export default function Home() {
  const sections = [
    { href: "/formulas", icon: Layers, title: "Formula Vault", text: "Flip through chapter-wise flashcards and track what you know.", meta: plural(formulas.length, "flashcard") },
    { href: "/questions", icon: FileText, title: "Previous Year Questions", text: "Practise by chapter and topic, with step-by-step solutions.", meta: `${questions.filter((q) => !q.sample).length} from board papers · ${plural(questions.filter((q) => q.sample).length, "sample")}` },
  ];
  return (
    <>
      <section className="py-6 text-center sm:py-12">
        <p className="mb-4 text-sm font-medium text-sage">ICSE Class 10</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Mathematics, made easier.</h1>
        <p className="mt-5 text-lg text-muted">Learn your formulas. Master your questions.</p>
      </section>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {sections.map(({ href, icon: Icon, title, text, meta }) => (
          <Link key={href} href={href} className="card-link group p-7!">
            <span className="grid size-11 place-items-center rounded-xl bg-sage-soft text-sage">
              <Icon size={22} aria-hidden />
            </span>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
            <p className="mt-6 flex items-center justify-between text-sm">
              <span className="text-muted">{meta}</span>
              <ArrowRight size={18} className="text-sage transition-transform group-hover:translate-x-1" aria-hidden />
            </p>
          </Link>
        ))}
      </div>
      <h2 className="mb-6 mt-16 text-2xl font-semibold tracking-tight">Chapters</h2>
      <ChapterGrid base="/chapters" />
    </>
  );
}
