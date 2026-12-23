import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeading } from "@/components/PageHeading";
import { QuestionBank } from "@/components/QuestionBank";

export const metadata: Metadata = { title: "Previous Year Questions" };

export default function QuestionsPage() {
  return (
    <>
      <PageHeading title="Previous Year Questions" subtitle="Mathematics and Physics. Filter by chapter, topic, year, marks and more." />
      <Suspense fallback={<p className="text-muted">Loading questions…</p>}>
        <QuestionBank />
      </Suspense>
    </>
  );
}
