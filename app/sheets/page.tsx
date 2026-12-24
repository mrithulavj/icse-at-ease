import type { Metadata } from "next";
import { ChapterList } from "@/components/ChapterList";
import { PageHeading } from "@/components/PageHeading";
import { SubjectTabs } from "@/components/SubjectTabs";
import { chapters } from "@/lib/data";
import { hasSheet } from "@/lib/sheets";

export const metadata: Metadata = { title: "Formula Sheet" };

export default function SheetsPage() {
  const only = chapters.filter((c) => hasSheet(c.id)).map((c) => c.id);
  return (
    <>
      <PageHeading title="Formula Sheet" subtitle="Formulas, theorems and notes, chapter by chapter." />
      <SubjectTabs
        panels={{
          maths: <ChapterList subject="maths" base="/sheets" only={only} />,
          physics: <ChapterList subject="physics" base="/sheets" only={only} />,
          chemistry: <ChapterList subject="chemistry" base="/sheets" only={only} />,
        }}
      />
    </>
  );
}
