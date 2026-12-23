"use client";

import { useMemo, useSyncExternalStore } from "react";

export type Mark = "known" | "revise";
type Progress = Record<string, Mark>;

const KEY = "icse-at-ease:progress";
const listeners = new Set<() => void>();
let memory = "{}"; // fallback when storage is blocked

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const parse = (raw: string): Progress => {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
};

/** Flashcard marks, saved in this browser only. */
export function useProgress() {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const progress = useMemo(() => parse(raw), [raw]);

  const save = (next: Progress) => {
    memory = JSON.stringify(next);
    try {
      localStorage.setItem(KEY, memory);
    } catch {}
    listeners.forEach((l) => l());
  };

  return {
    progress,
    mark: (id: string, value: Mark) => save({ ...parse(read()), [id]: value }),
    clear: (ids: string[]) => {
      const next = parse(read());
      ids.forEach((id) => delete next[id]);
      save(next);
    },
  };
}
