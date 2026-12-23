import type { Metadata } from "next";
import { SubjectChapters } from "@/components/SubjectChapters";
import { PageHeading } from "@/components/PageHeading";

export const metadata: Metadata = { title: "Formula Vault" };

export default function FormulasPage() {
  return (
    <>
      <PageHeading title="Formula Vault" subtitle="Pick a chapter. Flip each card and mark what you know." />
      <SubjectChapters base="/formulas" />
    </>
  );
}
