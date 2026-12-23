import { Fragment } from "react";

/** Plain Unicode maths, with {{top|bottom}} stacked as a fraction and [[a, b], [c, d]] drawn as a matrix. */
export function MathText({ children }: { children: string }) {
  const parts = children.split(/(\{\{[^{}|]*\|[^{}]*\}\}|\[\[[^[\]]*\](?:\s*,\s*\[[^[\]]*\])*\])/g);
  return (
    <span className="math whitespace-pre-wrap">
      {parts.map((part, i) => {
        if (part.startsWith("{{")) {
          const [top, bottom] = part.slice(2, -2).split("|");
          return (
            <span key={i} className="frac">
              <span>{top}</span>
              <span className="sr-only"> over </span>
              <span className="frac-den">{bottom}</span>
            </span>
          );
        }
        if (!part.startsWith("[[")) return <Fragment key={i}>{part}</Fragment>;
        const rows = [...part.slice(1, -1).matchAll(/\[([^\]]*)\]/g)].map((m) => m[1].split(",").map((v) => v.trim()));
        return (
          <span
            key={i}
            role="img"
            aria-label={`matrix ${rows.map((r) => r.join(", ")).join("; ")}`}
            className="mx-1 inline-grid gap-x-4 rounded-md border-x-2 border-current px-2 text-center align-middle leading-snug"
            style={{ gridTemplateColumns: `repeat(${rows[0].length}, auto)` }}
          >
            {rows.flat().map((cell, j) => <span key={j}>{cell}</span>)}
          </span>
        );
      })}
    </span>
  );
}
