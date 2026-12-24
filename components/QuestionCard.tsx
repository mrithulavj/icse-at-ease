import { ChevronDown, ChevronUp } from "lucide-react";
import { DataTable } from "./DataTable";
import { MathText } from "./MathText";
import { Options } from "./Options";
import { SolutionSteps } from "./SolutionSteps";
import type { Question, Solution } from "@/lib/types";

type Props = {
  question: Question;
  solution?: Solution;
  chapterName: string;
  topicName: string;
  open: boolean;
  onToggle: () => void;
};

export function QuestionCard({ question: q, solution, chapterName, topicName, open, onToggle }: Props) {
  return (
    <article className="card p-5 sm:p-6">
      <div className="avoid-break">
        <div className="flex flex-wrap items-center gap-2">
          {q.sample && <span className="chip border-amber-line! bg-amber-soft font-semibold text-amber-ink!">SAMPLE · not a PYQ</span>}
          <span className="chip">{q.specimen ? `${q.year} specimen paper` : (q.year ?? "No exam year")}</span>
          <span className="chip">Q. {q.questionNumber}</span>
          <span className="chip">{q.marks} {q.marks === 1 ? "mark" : "marks"}{q.marksEstimated ? " (est.)" : ""}</span>
          <span className="chip">{q.difficulty}</span>
          <span className="chip">{q.type}</span>
        </div>
        <p className="mt-3 text-xs text-muted">{chapterName === topicName ? chapterName : `${chapterName} › ${topicName}`}</p>
        <p className="mt-2 text-lg leading-relaxed"><MathText>{q.text}</MathText></p>
        {q.table && (
          <div className="mt-3">
            <DataTable rows={q.table} />
          </div>
        )}
        {q.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={q.image} alt={`Diagram for question ${q.questionNumber}`} className="mt-3 max-h-96 max-w-full rounded-lg border border-line bg-white p-2" />
        )}
        {q.note && <p className="mt-3 rounded-lg border border-amber-line bg-amber-soft px-3 py-2 text-sm text-amber-ink"><MathText>{q.note}</MathText></p>}
        {q.options && <Options options={q.options} correct={q.correct} />}
        {!q.sample && <p className="mt-3 text-xs text-muted">Source: {q.paperSource}</p>}
      </div>
      <button className="btn no-print mt-4" onClick={onToggle} aria-expanded={open}>
        {open ? <ChevronUp size={16} aria-hidden /> : <ChevronDown size={16} aria-hidden />}
        {open ? "Hide solution" : "Show solution"}
      </button>
      {open && (
        <div className="mt-4 border-t border-line pt-4">
          <SolutionSteps question={q} solution={solution} />
        </div>
      )}
    </article>
  );
}
