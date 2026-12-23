import type { Metadata } from "next";
import { SubjectChapters } from "@/components/SubjectChapters";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "Subjects" };

export default function ChaptersPage() {
  return (
    <>
      <PageHeading title="Subjects" subtitle="Choose a subject, then a chapter." />
      <SubjectChapters base="/chapters" />
    </>
  );
}
