import { MathText } from "./MathText";

/** A small table; the first cell of each row is its label. */
export function DataTable({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="math border-collapse text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={`border border-line px-3 py-1.5 text-center ${j === 0 ? "font-semibold" : ""}`}>
                  <MathText>{cell}</MathText>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
