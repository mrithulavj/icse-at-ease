import type { Metadata } from "next";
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
  return (
    <>
      <PageHeading title={chapter.name} subtitle="Formula sheet" back={{ href: chapter.subject === "maths" ? "/sheets" : `/sheets?subject=${chapter.subject}`, label: "Formula Sheet" }} />
      <Sheet markdown={markdown} />
    </>
  );
}
