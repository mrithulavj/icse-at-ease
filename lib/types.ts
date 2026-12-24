export type Subject = "maths" | "physics" | "chemistry";
export type Chapter = { id: string; number: number; name: string; unit: string; subject: Subject };
export type Topic = { id: string; chapterId: string; name: string };
export type Formula = {
  id: string;
  chapterId: string;
  name: string;
  formula: string;
  variables: { symbol: string; meaning: string }[];
  explanation?: string;
  example?: string;
};
export type Difficulty = "Easy" | "Medium" | "Hard";
export type Question = {
  id: string;
  chapterId: string;
  topicId: string;
  sample: boolean;
  /** Examination year. null only for sample questions. */
  year: number | null;
  paperSource: string;
  questionNumber: string;
  marks: number;
  difficulty: Difficulty;
  type: string;
  text: string;
  options?: string[];
  /** Rows of a data table; the first cell of each row is its label. */
  table?: string[][];
  /** Diagram, as a path inside /public. */
  image?: string;
  /** True for CISCE specimen (model) papers. */
  specimen?: boolean;
  /** True when no marks are printed in the source, so ours are a guess. */
  marksEstimated?: boolean;
  /** Index of the right option, for multiple-choice questions. */
  correct?: number;
  /** Editor's remark, e.g. about a misprint in the paper. */
  note?: string;
};
export type SolutionStep = {
  working: string;
  formula?: string;
  /** Marks this step earns in the marking scheme. */
  marks?: number;
  /** Graph or construction, as a path inside /public. */
  image?: string;
  /** Working table; the first cell of each row is its label. */
  table?: string[][];
  explanation?: string;
  importantManipulation?: string;
  commonMistake?: string;
};
export type Solution = { questionId: string; steps: SolutionStep[]; answer: string };
