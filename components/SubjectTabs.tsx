"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { subjects } from "@/lib/data";
import type { Subject } from "@/lib/types";

type Panels = Record<Subject, React.ReactNode>;

function Tabs({ panels, active }: { panels: Panels; active: Subject }) {
  const select = (id: Subject) =>
    window.history.replaceState(null, "", id === "maths" ? window.location.pathname : `?subject=${id}`);
  return (
    <>
      <div role="group" aria-label="Subject" className="mb-6 inline-flex rounded-full border border-line bg-surface p-1">
        {subjects.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={active === s.id}
            onClick={() => select(s.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${active === s.id ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      {panels[active]}
    </>
  );
}

function FromUrl({ panels }: { panels: Panels }) {
  const param = useSearchParams().get("subject");
  const active = subjects.find((s) => s.id === param)?.id ?? "maths";
  return <Tabs panels={panels} active={active} />;
}

/** Subject switch. The choice is kept in the URL, so Back links return to it. */
export function SubjectTabs({ panels }: { panels: Panels }) {
  return (
    <Suspense fallback={<Tabs panels={panels} active="maths" />}>
      <FromUrl panels={panels} />
    </Suspense>
  );
}
