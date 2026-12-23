import { AlertTriangle, Sparkles } from "lucide-react";
import { MathText } from "./MathText";
import { oneStepPerLine } from "@/lib/lines";
import { DataTable } from "./DataTable";
import type { Question, Solution } from "@/lib/types";

export function SolutionSteps({ question, solution }: { question: Question; solution?: Solution }) {
  if (!solution) return <p className="text-sm text-muted">A solution has not been added yet.</p>;
  const total = `${question.marks} ${question.marks === 1 ? "mark" : "marks"}`;
  return (
    <div>
      <p className="mb-3 text-sm text-muted">
        <span className="font-semibold text-ink">Marking: {total}.</span>{" "}
        {question.marksEstimated
          ? "These marks and the split between steps are an estimate, not CISCE’s marking scheme."
          : question.marks > 1
            ? "The total is as printed on the paper. The split between steps is a suggestion, not CISCE’s marking scheme."
            : "As printed on the paper."}
      </p>
      <ol className="space-y-3">
        {solution.steps.map((step, i) => (
          <li
            key={i}
            className={`avoid-break rounded-xl border p-4 ${step.importantManipulation ? "border-amber-line bg-amber-soft" : "border-line"}`}
          >
            {step.importantManipulation && (
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-ink">
                <Sparkles size={14} aria-hidden /> IMPORTANT MANIPULATION
              </p>
            )}
            <div className="flex gap-3">
              <span className="text-sm font-semibold text-accent">{i + 1}</span>
              <div className="min-w-0 flex-1 space-y-2">
                {step.formula && (
                  <div className="formula-box">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-accent">Formula</span>
                    <MathText>{step.formula}</MathText>
                  </div>
                )}
                <p className="text-lg leading-loose break-words"><MathText>{oneStepPerLine(step.working)}</MathText></p>
                {step.table && <DataTable rows={step.table} />}
                {step.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={step.image} alt="Graph or construction for this step" className="max-h-96 max-w-full rounded-lg border border-line bg-white p-2" />
                )}
                {step.marks && (
                  <p className="text-right text-xs font-semibold text-accent">[{step.marks} {step.marks === 1 ? "mark" : "marks"}]</p>
                )}
                {step.explanation && <p className="text-sm text-muted">{step.explanation}</p>}
                {step.importantManipulation && <p className="text-sm font-medium text-amber-ink"><MathText>{step.importantManipulation}</MathText></p>}
                {step.commonMistake && (
                  <p className="flex gap-2 rounded-lg border border-danger-line bg-danger-soft p-2.5 text-sm text-danger-ink">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
                    <span><span className="font-semibold">Common mistake: </span><MathText>{step.commonMistake}</MathText></span>
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="answer-box avoid-break">
        <span className="block text-xs font-semibold uppercase tracking-wider text-accent">Answer · {total}</span>
        <span className="text-lg font-semibold"><MathText>{solution.answer}</MathText></span>
      </div>
    </div>
  );
}
