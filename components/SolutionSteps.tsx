import { AlertTriangle, Sparkles } from "lucide-react";
import { MathText } from "./MathText";
import type { Solution } from "@/lib/types";

export function SolutionSteps({ solution }: { solution?: Solution }) {
  if (!solution) return <p className="text-sm text-muted">A solution has not been added yet.</p>;
  return (
    <div>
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
                <p className="text-lg leading-relaxed break-words"><MathText>{step.working}</MathText></p>
                {step.formula && (
                  <p className="text-sm">
                    <span className="font-semibold text-muted">Formula used: </span>
                    <MathText>{step.formula}</MathText>
                  </p>
                )}
                {step.explanation && <p className="text-sm text-muted">{step.explanation}</p>}
                {step.importantManipulation && <p className="text-sm font-medium text-amber-ink">{step.importantManipulation}</p>}
                {step.commonMistake && (
                  <p className="flex gap-2 rounded-lg border border-danger-line bg-danger-soft p-2.5 text-sm text-danger-ink">
                    <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
                    <span><span className="font-semibold">Common mistake: </span>{step.commonMistake}</span>
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-xl bg-accent-soft px-4 py-3">
        <span className="font-semibold">Answer: </span>
        <MathText>{solution.answer}</MathText>
      </p>
    </div>
  );
}
