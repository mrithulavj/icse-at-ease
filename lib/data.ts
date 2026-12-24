import chaptersJson from "@/data/chapters.json";
import topicsJson from "@/data/topics.json";
import formulasJson from "@/data/formulas.json";
import questionsJson from "@/data/questions.json";
import solutionsJson from "@/data/solutions.json";
import type { Chapter, Formula, Question, Solution, Subject, Topic } from "./types";

export const chapters = chaptersJson as Chapter[];
export const topics = topicsJson as Topic[];
export const formulas = formulasJson as Formula[];
export const questions = questionsJson as Question[];
export const solutions = solutionsJson as Solution[];

export const getChapter = (id: string) => chapters.find((c) => c.id === id);
export const topicsOf = (chapterId: string) => topics.filter((t) => t.chapterId === chapterId);
export const formulasOf = (chapterId: string) => formulas.filter((f) => f.chapterId === chapterId);
export const questionsOf = (chapterId: string) => questions.filter((q) => q.chapterId === chapterId);
export const subjects = [
  { id: "maths", name: "Mathematics" },
  { id: "physics", name: "Physics" },
  { id: "chemistry", name: "Chemistry" },
] as const;
export const chaptersOf = (subject: Subject) => chapters.filter((c) => c.subject === subject).sort((a, b) => a.number - b.number);

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
