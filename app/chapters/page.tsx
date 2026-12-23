import type { Metadata } from "next";
import { ChapterGrid } from "@/components/ChapterGrid";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "Chapters" };

export default function ChaptersPage() {
  return (
    <>
      <PageHeading title="Mathematics chapters" subtitle="Open a chapter to see its topics and formulas." />
      <ChapterGrid base="/chapters" />
    </>
  );
}
