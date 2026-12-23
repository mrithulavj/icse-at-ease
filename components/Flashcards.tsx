"use client";

import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";
import { MathText } from "./MathText";
import { useProgress } from "@/lib/useProgress";
import type { Formula } from "@/lib/types";

type QueueItem = {
  card: Formula;
  key: string;
  isReview: boolean;
};

const buildInitialQueue = (cards: Formula[]): QueueItem[] =>
  cards.map((card) => ({ card, key: card.id, isReview: false }));

export function Flashcards({ cards }: { cards: Formula[] }) {
  const { progress, mark, clear } = useProgress();
  const [queue, setQueue] = useState<QueueItem[]>(() => buildInitialQueue(cards));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [requeuedNotice, setRequeuedNotice] = useState<string | null>(null);

  if (!cards.length) {
    return <p className="card p-8 text-center text-muted">No formulas added for this chapter yet.</p>;
  }

  const current = queue[index];
  const card = current.card;
  const yesCount = cards.filter((c) => progress[c.id] === "known").length;
  const noCount = cards.filter((c) => progress[c.id] === "revise").length;
  const isLongAnswer = card.formula.length > 60 || card.formula.includes("\n");

  const go = (i: number) => {
    const clamped = Math.max(0, Math.min(queue.length - 1, i));
    setIndex(clamped);
    setFlipped(false);
    setCompleted(false);
    setRequeuedNotice(null);
  };

  const browseAll = () => {
    setQueue(buildInitialQueue(cards));
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setRequeuedNotice(null);
  };

  const answer = (value: "known" | "revise") => {
    mark(card.id, value);
    if (value === "revise") {
      const nextQueue: QueueItem[] = [
        ...queue,
        { card, key: `${card.id}-r${queue.length}`, isReview: true },
      ];
      setQueue(nextQueue);
      setIndex(index + 1);
      setFlipped(false);
      setRequeuedNotice("Added to the end of the deck to review again.");
    } else {
      setRequeuedNotice(null);
      if (index < queue.length - 1) {
        setIndex(index + 1);
        setFlipped(false);
      } else {
        setFlipped(false);
        setCompleted(true);
      }
    }
  };

  const reset = () => {
    clear(cards.map((c) => c.id));
    setQueue(buildInitialQueue(cards));
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setRequeuedNotice(null);
  };

  return (
    <div
      className="mx-auto max-w-2xl"
      onKeyDown={(e) => {
        if (completed) return;
        if (e.key === "ArrowRight" && index < queue.length - 1) go(index + 1);
        if (e.key === "ArrowLeft" && index > 0) go(index - 1);
      }}
    >
      <div className="mb-2 flex justify-between text-sm text-muted">
        <span>{completed ? `Done (${cards.length} of ${cards.length})` : `Card ${index + 1} of ${queue.length}`}</span>
        <span>{yesCount} yes · {noCount} no</span>
      </div>
      <div
        className="flex h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Cards known"
        aria-valuenow={yesCount}
        aria-valuemin={0}
        aria-valuemax={cards.length}
      >
        <div className="bg-accent transition-all" style={{ width: `${(yesCount / cards.length) * 100}%` }} />
        <div className="bg-amber-line transition-all" style={{ width: `${(noCount / cards.length) * 100}%` }} />
      </div>

      {completed ? (
        <div className="card mt-5 flex min-h-80 flex-col items-center justify-center gap-5 p-8 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent">
            <Check size={24} aria-hidden />
          </span>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Finished all {cards.length} cards</h2>
            <p className="mt-2 text-sm text-muted">
              Great work — you&apos;ve gone through the entire deck, including any cards reviewed at the end.
            </p>
          </div>
          <div className="grid w-full max-w-xs grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-accent/30 bg-accent-soft p-3">
              <p className="text-2xl font-semibold text-accent-strong">{yesCount}</p>
              <p className="text-muted">Yes</p>
            </div>
            <div className="rounded-xl border border-amber-line bg-amber-soft p-3">
              <p className="text-2xl font-semibold text-amber-ink">{noCount}</p>
              <p className="text-muted">No</p>
            </div>
          </div>
          <div className="mt-1 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn" onClick={browseAll}>
              Browse cards
            </button>
            <button type="button" className="btn-primary" onClick={reset}>
              <RotateCcw size={16} aria-hidden /> Start over
            </button>
          </div>
        </div>
      ) : (
        <>
          <button
            key={current.key}
            type="button"
            onClick={() => setFlipped(!flipped)}
            aria-expanded={flipped}
            className="card mt-5 flex min-h-80 w-full flex-col items-center justify-center gap-5 p-6 text-center sm:p-10"
          >
            {(current.isReview || progress[card.id]) && (
              <span
                className={`chip ${
                  !current.isReview && progress[card.id] === "known"
                    ? "border-accent! text-accent!"
                    : "border-amber-line! text-amber-ink!"
                }`}
              >
                {current.isReview ? "Review again" : progress[card.id] === "known" ? "Yes" : "No"}
              </span>
            )}
            {!flipped ? (
              <>
                <span className="text-2xl font-semibold tracking-tight sm:text-3xl"><MathText>{card.name}</MathText></span>
                <span className="text-sm text-muted">Click to reveal the answer</span>
              </>
            ) : (
              <>
                <span className="text-sm text-muted"><MathText>{card.name}</MathText></span>
                <span
                  className={
                    isLongAnswer
                      ? "w-full max-w-md text-left text-base leading-relaxed sm:text-lg"
                      : "text-2xl leading-relaxed sm:text-3xl"
                  }
                >
                  <MathText>{card.formula}</MathText>
                </span>
                {card.explanation && <span className="max-w-md text-sm text-muted">{card.explanation}</span>}
                {card.variables.length > 0 && (
                  <span className="w-full max-w-md border-t border-line pt-4 text-left text-sm">
                    {card.variables.map((v) => (
                      <span key={v.symbol} className="flex gap-3 py-0.5">
                        <span className="math shrink-0 font-semibold">{v.symbol}</span>
                        <span className="text-muted"><MathText>{v.meaning}</MathText></span>
                      </span>
                    ))}
                  </span>
                )}
                {card.example && (
                  <span className="w-full max-w-md rounded-xl bg-accent-soft p-3 text-left text-sm">
                    <span className="font-semibold">Example: </span>
                    <MathText>{card.example}</MathText>
                  </span>
                )}
              </>
            )}
          </button>

          {requeuedNotice && (
            <p className="mt-3 text-center text-xs font-medium text-amber-ink" role="status">
              {requeuedNotice}
            </p>
          )}

          <p className="mt-4 text-center text-xs font-medium uppercase tracking-wider text-muted">
            Did you know this?
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="btn border-amber-line! bg-amber-soft! py-3 text-amber-ink"
              onClick={() => answer("revise")}
            >
              <X size={16} aria-hidden /> No
            </button>
            <button
              type="button"
              className="btn-primary py-3"
              onClick={() => answer("known")}
            >
              <Check size={16} aria-hidden /> Yes
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button type="button" className="btn" disabled={index === 0} onClick={() => go(index - 1)}>
              <ChevronLeft size={16} aria-hidden /> Previous
            </button>
            <button
              type="button"
              className="text-sm text-muted underline-offset-4 hover:underline"
              onClick={reset}
            >
              Reset progress
            </button>
            <button type="button" className="btn" disabled={index === queue.length - 1} onClick={() => go(index + 1)}>
              Next <ChevronRight size={16} aria-hidden />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
