import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { chaptersOf, formulasOf, plural, questionsOf } from "@/lib/data";
import type { Subject } from "@/lib/types";

type Props = { subject: Subject; base: "/chapters" | "/formulas" | "/sheets"; only?: string[] };

export function ChapterList({ subject, base, only }: Props) {
  const list = chaptersOf(subject).filter((c) => !only || only.includes(c.id));
  const units = [...new Set(list.map((c) => c.unit))];
  // Physics has no question bank yet, so its chapters open the Formula Vault directly.
  const root = subject === "maths" || base === "/sheets" ? base : "/formulas";
  return (
    <div className="space-y-8">
      {units.map((unit) => (
        <section key={unit}>
          {units.length > 1 && <h3 className="mb-2 px-1 text-sm font-medium text-muted">{unit}</h3>}
          <ul className="card divide-y divide-line overflow-hidden">
            {list.filter((c) => c.unit === unit).map((chapter) => {
              const cards = formulasOf(chapter.id).length;
              const questions = questionsOf(chapter.id).length;
              return (
                <li key={chapter.id}>
                  <Link href={`${root}/${chapter.id}`} className="group flex items-center gap-4 px-4 py-3.5 hover:bg-accent-soft sm:px-5">
                    <span className="w-5 shrink-0 text-sm tabular-nums text-muted">{chapter.number}</span>
                    <span className="min-w-0 flex-1 font-medium">{chapter.name}</span>
                    <span className="shrink-0 text-right text-sm text-muted">
                      {root === "/sheets" ? "Notes" : cards ? plural(cards, "card") : "No cards yet"}
                      {root === "/chapters" && questions > 0 && <span className="hidden sm:inline"> · {plural(questions, "question")}</span>}
                    </span>
                    <ChevronRight size={16} className="shrink-0 text-muted group-hover:text-accent" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
