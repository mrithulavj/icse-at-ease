import type { Metadata } from "next";
import { SubjectChapters } from "@/components/SubjectChapters";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "Chapters" };

export default function ChaptersPage() {
  return (
    <>
      <PageHeading title="Chapters" subtitle="Choose a subject, then a chapter." />
      <SubjectChapters base="/chapters" />
    </>
  );
}
