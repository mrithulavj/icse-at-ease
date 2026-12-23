"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { MathText } from "./MathText";
import { useProgress } from "@/lib/useProgress";
import type { Formula } from "@/lib/types";

export function Flashcards({ cards }: { cards: Formula[] }) {
  const { progress, mark, clear } = useProgress();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!cards.length) return <p className="card p-8 text-center text-muted">No formulas added for this chapter yet.</p>;

  const card = cards[index];
  const known = cards.filter((c) => progress[c.id] === "known").length;
  const revise = cards.filter((c) => progress[c.id] === "revise").length;

  const go = (i: number) => {
    setIndex((i + cards.length) % cards.length);
    setFlipped(false);
  };
  const answer = (value: "known" | "revise") => {
    mark(card.id, value);
    if (index < cards.length - 1) go(index + 1);
  };

  return (
    <div
      className="mx-auto max-w-2xl"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="mb-2 flex justify-between text-sm text-muted">
        <span>Card {index + 1} of {cards.length}</span>
        <span>{known} known · {revise} to revise</span>
      </div>
      <div
        className="flex h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Cards known"
        aria-valuenow={known}
        aria-valuemin={0}
        aria-valuemax={cards.length}
      >
        <div className="bg-sage transition-all" style={{ width: `${(known / cards.length) * 100}%` }} />
        <div className="bg-amber-line transition-all" style={{ width: `${(revise / cards.length) * 100}%` }} />
      </div>

      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        aria-expanded={flipped}
        className="card mt-5 flex min-h-80 w-full flex-col items-center justify-center gap-5 p-6 text-center sm:p-10"
      >
        {progress[card.id] && (
          <span className={`chip ${progress[card.id] === "known" ? "border-sage! text-sage!" : "border-amber-line! text-amber-ink!"}`}>
            {progress[card.id] === "known" ? "Known" : "Revise again"}
          </span>
        )}
        {!flipped ? (
          <>
            <span className="text-2xl font-semibold tracking-tight sm:text-3xl">{card.name}</span>
            <span className="text-sm text-muted">Click to reveal the formula</span>
          </>
        ) : (
          <>
            <span className="text-sm text-muted">{card.name}</span>
            <span className="text-2xl leading-relaxed sm:text-3xl"><MathText>{card.formula}</MathText></span>
            {card.explanation && <span className="max-w-md text-sm text-muted">{card.explanation}</span>}
            <span className="w-full max-w-md border-t border-line pt-4 text-left text-sm">
              {card.variables.map((v) => (
                <span key={v.symbol} className="flex gap-3 py-0.5">
                  <span className="math shrink-0 font-semibold">{v.symbol}</span>
                  <span className="text-muted">{v.meaning}</span>
                </span>
              ))}
            </span>
            {card.example && (
              <span className="w-full max-w-md rounded-xl bg-sage-soft p-3 text-left text-sm">
                <span className="font-semibold">Example: </span>
                <MathText>{card.example}</MathText>
              </span>
            )}
          </>
        )}
      </button>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="btn border-amber-line! bg-amber-soft! py-3 text-amber-ink" onClick={() => answer("revise")}>
          <RotateCcw size={16} aria-hidden /> Revise again
        </button>
        <button className="btn-primary py-3" onClick={() => answer("known")}>
          <Check size={16} aria-hidden /> Known
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button className="btn" onClick={() => go(index - 1)}><ChevronLeft size={16} aria-hidden /> Previous</button>
        <button
          className="text-sm text-muted underline-offset-4 hover:underline"
          onClick={() => {
            clear(cards.map((c) => c.id));
            go(0);
          }}
        >
          Reset progress
        </button>
        <button className="btn" onClick={() => go(index + 1)}>Next <ChevronRight size={16} aria-hidden /></button>
      </div>
    </div>
  );
}
