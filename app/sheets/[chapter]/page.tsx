import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/PageHeading";
import { Sheet } from "@/components/Sheet";
import { chapters, getChapter } from "@/lib/data";
import { hasSheet, readSheet } from "@/lib/sheets";

type Props = { params: Promise<{ chapter: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => chapters.filter((c) => hasSheet(c.id)).map((c) => ({ chapter: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getChapter((await params).chapter)?.name} formula sheet` };
}

export default async function ChapterSheetPage({ params }: Props) {
  const chapter = getChapter((await params).chapter);
  const markdown = chapter && readSheet(chapter.id);
  if (!chapter || !markdown) notFound();
  const siblings = chapters.filter((c) => c.subject === chapter.subject && hasSheet(c.id)).sort((a, b) => a.number - b.number);
  const next = siblings[siblings.findIndex((c) => c.id === chapter.id) + 1];
  return (
    <>
      <PageHeading title={chapter.name} subtitle="Formula sheet" back={{ href: chapter.subject === "maths" ? "/sheets" : `/sheets?subject=${chapter.subject}`, label: "Formula Sheet" }} />
      <Sheet markdown={markdown} />
      {next && (
        <Link href={`/sheets/${next.id}`} className="card no-print mt-5 flex items-center justify-between gap-3 p-5 hover:border-accent">
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-accent">Next chapter</span>
            <span className="text-lg font-semibold">{next.name}</span>
          </span>
          <ArrowRight size={22} className="shrink-0 text-accent" aria-hidden />
        </Link>
      )}
    </>
  );
}
