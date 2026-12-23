import type { Metadata } from "next";
import { ChapterGrid } from "@/components/ChapterGrid";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "Formula Vault" };

export default function FormulasPage() {
  return (
    <>
      <PageHeading title="Formula Vault" subtitle="Pick a chapter. Flip each card and mark what you know." />
      <ChapterGrid base="/formulas" />
    </>
  );
}
