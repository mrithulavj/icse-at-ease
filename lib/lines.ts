/**
 * Puts each step of a calculation on its own line: a new line before every ⇒, and before the
 * second and later "=" in a chain. Signs inside brackets, fractions and matrices are left alone.
 */
export function oneStepPerLine(text: string): string {
  return text
    .split("\n")
    .flatMap((line) => {
      // LaTeX lines already hold one step each.
      if (line.includes("$")) return [line];
      const out: string[] = [];
      let depth = 0;
      let start = 0;
      let equals = 0;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if ("([{".includes(c)) depth++;
        else if (")]}".includes(c)) depth = Math.max(0, depth - 1);
        else if (!depth && (c === "⇒" || c === "=")) {
          if (c === "=") equals++;
          if ((c === "⇒" || equals > 1) && line.slice(start, i).trim()) {
            out.push(line.slice(start, i).trim());
            start = i;
          }
          if (c === "⇒") equals = 0;
        }
      }
      out.push(line.slice(start).trim());
      // A new sentence that carries working also starts on its own line.
      return out.flatMap((part) => part.split(/(?<=[^.\s]{2}[.;]) (?=[A-Z(∴∠△Δ])(?![^{}]*\}\})/));
    })
    .join("\n");
}
