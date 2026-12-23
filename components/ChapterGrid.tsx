import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { chapters, formulasOf, plural, questionsOf, units } from "@/lib/data";

type Props = { base: "/chapters" | "/formulas" };

export function ChapterGrid({ base }: Props) {
  return (
    <div className="space-y-10">
      {units.map((unit) => (
        <section key={unit}>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">{unit}</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.filter((c) => c.unit === unit).map((chapter) => (
              <Link key={chapter.id} href={`${base}/${chapter.id}`} className="card-link group">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sage-soft text-sm font-semibold text-sage-dark">
                    {chapter.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">{chapter.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {plural(formulasOf(chapter.id).length, "card")}
                      {base === "/chapters" && ` · ${plural(questionsOf(chapter.id).length, "question")}`}
                    </p>
                  </div>
                  <ChevronRight size={18} className="mt-1 text-muted group-hover:text-sage" aria-hidden />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
