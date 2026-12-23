"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { MathText } from "./MathText";

/** Multiple-choice options. A clicked option turns green if it is right and red if it is not. */
export function Options({ options, correct }: { options: string[]; correct?: number }) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const last = [...picked].at(-1);
  return (
    <div className="mt-3">
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option, i) => {
          const state = !picked.has(i) || correct === undefined ? "" : i === correct ? "option-right" : "option-wrong";
          return (
            <button
              key={i}
              type="button"
              className={`option ${state}`}
              onClick={() => setPicked(new Set([...[...picked].filter((p) => p !== i), i]))}
            >
              <span className="mr-2 text-muted">({String.fromCharCode(97 + i)})</span>
              <MathText>{option}</MathText>
              {state === "option-right" && <Check size={16} className="ml-auto shrink-0" aria-hidden />}
              {state === "option-wrong" && <X size={16} className="ml-auto shrink-0" aria-hidden />}
            </button>
          );
        })}
      </div>
      <p className="no-print mt-2 text-sm font-medium" aria-live="polite">
        {last === undefined || correct === undefined ? "" : last === correct ? "Correct." : "Incorrect, try again."}
      </p>
    </div>
  );
}
