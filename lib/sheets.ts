import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const file = (chapterId: string) => path.join(process.cwd(), "content", "sheets", `${chapterId}.md`);

/** Formula-sheet notes for a chapter: content/sheets/<chapterId>.md */
export const hasSheet = (chapterId: string) => existsSync(file(chapterId));

export function readSheet(chapterId: string) {
  if (!hasSheet(chapterId)) return null;
  // Also accept \( \) and \[ \] maths, as AI tools often produce it.
  return readFileSync(file(chapterId), "utf8")
    .replace(/\\{1,2}\[|\\{1,2}\]/g, "$$$$")
    .replace(/\\{1,2}[()]/g, "$$");
}
