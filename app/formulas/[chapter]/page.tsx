import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Flashcards } from "@/components/Flashcards";
import { PageHeading } from "@/components/PageHeading";
import { chapters, formulasOf, getChapter } from "@/lib/data";

type Props = { params: Promise<{ chapter: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => chapters.map((c) => ({ chapter: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${getChapter((await params).chapter)?.name} formulas` };
}

export default async function ChapterFormulasPage({ params }: Props) {
  const chapter = getChapter((await params).chapter);
  if (!chapter) notFound();
  return (
    <>
      <PageHeading title={chapter.name} subtitle="Formula flashcards" back={{ href: chapter.subject === "maths" ? "/formulas" : `/formulas?subject=${chapter.subject}`, label: "Formula Vault" }} />
      <Flashcards key={chapter.id} cards={formulasOf(chapter.id)} />
    </>
  );
}
