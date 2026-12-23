import { Fragment } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

/** Splits text into plain runs, matrices and fractions. Fractions may sit inside one another. */
function split(text: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let i = 0;
  while (i < text.length) {
    let end = -1;
    if (text[i] === "$") {
      const close = text.indexOf("$", i + 1);
      if (close > 0) end = close + 1;
    } else if (text.startsWith("{{", i)) {
      let depth = 0;
      for (let j = i; j < text.length; j++) {
        if (text.startsWith("{{", j)) { depth++; j++; }
        else if (text.startsWith("}}", j)) { depth--; j++; if (!depth) { end = j + 1; break; } }
      }
    } else if (text.startsWith("[[", i)) {
      const match = /^\[\[[^[\]]*\](?:\s*,\s*\[[^[\]]*\])*\]/.exec(text.slice(i));
      if (match) end = i + match[0].length;
    }
    if (end < 0) { i++; continue; }
    parts.push(text.slice(start, i), text.slice(i, end));
    start = i = end;
  }
  parts.push(text.slice(start));
  return parts;
}

/** The two halves of a fraction, divided at the | that is not inside an inner fraction. */
function halves(body: string): [string, string] {
  let depth = 0;
  for (let i = 0; i < body.length; i++) {
    if (body.startsWith("{{", i)) { depth++; i++; }
    else if (body.startsWith("}}", i)) { depth--; i++; }
    else if (body[i] === "|" && !depth) return [body.slice(0, i), body.slice(i + 1)];
  }
  return [body, ""];
}

/** Plain Unicode maths and $LaTeX$, with {{top|bottom}} stacked as a fraction and [[a, b], [c, d]] drawn as a matrix. */
export function MathText({ children }: { children: string }) {
  const parts = split(children);
  return (
    <span className="math whitespace-pre-wrap">
      {parts.map((part, i) => {
        if (part.length > 1 && part.startsWith("$") && part.endsWith("$")) {
          const html = katex.renderToString(`\\displaystyle ${part.slice(1, -1)}`, { throwOnError: false, strict: false });
          return <span key={i} className="tex" dangerouslySetInnerHTML={{ __html: html }} />;
        }
        if (part.startsWith("{{")) {
          const [top, bottom] = halves(part.slice(2, -2));
          return (
            <span key={i} className="frac">
              <span><MathText>{top}</MathText></span>
              <span className="sr-only"> over </span>
              <span className="frac-den"><MathText>{bottom}</MathText></span>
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
            {rows.flat().map((cell, j) => <span key={j}><MathText>{cell}</MathText></span>)}
          </span>
        );
      })}
    </span>
  );
}
