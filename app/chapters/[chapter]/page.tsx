import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Layers } from "lucide-react";
import { PageHeading } from "@/components/PageHeading";
import { chaptersOf, formulasOf, getChapter, plural, questionsOf, topicsOf } from "@/lib/data";

type Props = { params: Promise<{ chapter: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => chaptersOf("maths").map((c) => ({ chapter: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getChapter((await params).chapter)?.name };
}

export default async function ChapterPage({ params }: Props) {
  const chapter = getChapter((await params).chapter);
  if (!chapter) notFound();
  const all = questionsOf(chapter.id);
  const chapterTopics = topicsOf(chapter.id);
  return (
    <>
      <PageHeading title={chapter.name} subtitle={chapter.unit} back={{ href: "/chapters", label: "All chapters" }} />
      <Link href={`/formulas/${chapter.id}`} className="card-link mb-8 flex! items-center gap-3">
        <Layers className="text-accent" aria-hidden />
        <span className="flex-1 font-medium">Revise formulas</span>
        <span className="text-sm text-muted">{plural(formulasOf(chapter.id).length, "card")}</span>
      </Link>
      {chapterTopics.length > 0 ? (
        <>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-xl font-semibold">Topics</h2>
            <Link href={`/questions?chapter=${chapter.id}`} className="text-sm font-medium text-accent hover:underline">
              View all {plural(all.length, "question")}
            </Link>
          </div>
          <ul className="card divide-y divide-line overflow-hidden">
            {chapterTopics.map((topic) => (
              <li key={topic.id}>
                <Link href={`/questions?chapter=${chapter.id}&topic=${topic.id}`} className="flex items-center gap-3 px-5 py-4 hover:bg-accent-soft">
                  <span className="flex-1">{topic.name}</span>
                  <span className="text-sm text-muted">{plural(all.filter((q) => q.topicId === topic.id).length, "question")}</span>
                  <ChevronRight size={18} className="text-muted" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="card p-6 text-sm text-muted">No practice questions added for this chapter yet.</p>
      )}
    </>
  );
}
