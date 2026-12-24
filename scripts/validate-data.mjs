// Checks the JSON content before every build, so a typo fails loudly.
import { existsSync, readFileSync } from "node:fs";

const load = (name) => {
  try {
    return JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), "utf8"));
  } catch (error) {
    console.error(`data/${name}.json is not valid JSON: ${error.message}`);
    process.exit(1);
  }
};
const [chapters, topics, formulas, questions, solutions] =
  ["chapters", "topics", "formulas", "questions", "solutions"].map(load);

const errors = [];
const unique = (rows, key, file) => {
  const seen = new Set();
  for (const row of rows) {
    if (seen.has(row[key])) errors.push(`${file}: duplicate ${key} "${row[key]}"`);
    seen.add(row[key]);
  }
  return seen;
};

const chapterIds = unique(chapters, "id", "chapters");
unique(topics, "id", "topics");
unique(formulas, "id", "formulas");
const questionIds = unique(questions, "id", "questions");
unique(solutions, "questionId", "solutions");

for (const c of chapters) if (!["maths", "physics", "chemistry"].includes(c.subject)) errors.push(`chapters: ${c.id} needs subject "maths", "physics" or "chemistry"`);
for (const t of topics) if (!chapterIds.has(t.chapterId)) errors.push(`topics: ${t.id} has unknown chapterId`);
for (const f of formulas) {
  if (!chapterIds.has(f.chapterId)) errors.push(`formulas: ${f.id} has unknown chapterId`);
  if (!f.name || !f.formula || !Array.isArray(f.variables)) errors.push(`formulas: ${f.id} needs name, formula, variables`);
}
for (const q of questions) {
  const at = `questions: ${q.id}`;
  if (!topics.some((t) => t.id === q.topicId && t.chapterId === q.chapterId)) errors.push(`${at} topicId does not belong to chapterId`);
  if (!q.text || !q.paperSource || !q.questionNumber) errors.push(`${at} needs text, paperSource, questionNumber`);
  if (!(q.marks > 0)) errors.push(`${at} needs marks`);
  if (!["Easy", "Medium", "Hard"].includes(q.difficulty)) errors.push(`${at} difficulty must be Easy, Medium or Hard`);
  if (!q.type) errors.push(`${at} needs a type`);
  if (q.image && !existsSync(new URL(`../public${q.image}`, import.meta.url))) errors.push(`${at} image not found: ${q.image}`);
  // A question with no solution yet may also leave out its correct option.
  const unanswered = q.correct === undefined && !solutions.some((s) => s.questionId === q.id);
  if (q.options && !unanswered && !(q.correct >= 0 && q.correct < q.options.length)) errors.push(`${at} needs the index of the correct option`);
  if (!q.sample && !Number.isInteger(q.year)) errors.push(`${at} is not a sample, so it needs its examination year`);
  if (q.sample && q.year !== null) errors.push(`${at} is a sample, so year must be null`);
}
for (const s of solutions) {
  for (const step of s.steps ?? []) if (step.image && !existsSync(new URL(`../public${step.image}`, import.meta.url))) errors.push(`solutions: ${s.questionId} image not found: ${step.image}`);
  if (!questionIds.has(s.questionId)) errors.push(`solutions: ${s.questionId} has no question`);
  if (!s.steps?.length || s.steps.some((step) => !step.working)) errors.push(`solutions: ${s.questionId} needs steps with working`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Content OK: ${chapters.length} chapters, ${topics.length} topics, ${formulas.length} formulas, ${questions.length} questions, ${solutions.length} solutions.`);
