"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Printer, RotateCcw, Search } from "lucide-react";
import { QuestionCard } from "./QuestionCard";
import { chapters, chaptersOf, plural, questions, solutions, subjects, topics } from "@/lib/data";

const PAGE_SIZE = 25;
const paperOrder = new Intl.Collator("en", { numeric: true });
const solutionById = new Map(solutions.map((s) => [s.questionId, s]));
const chapterById = new Map(chapters.map((c) => [c.id, c]));
const topicById = new Map(topics.map((t) => [t.id, t]));
const subjectOf = (chapterId: string) => chapterById.get(chapterId)?.subject ?? "";
const inSubject = (subject: string) => questions.filter((q) => !subject || subjectOf(q.chapterId) === subject);

type SelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  all: string;
  options: { value: string; label: string }[];
};

function Select({ label, value, onChange, all, options }: SelectProps) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <select className="field mt-1.5 font-normal" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function QuestionBank() {
  // Filters live in the URL, so a filtered view can be bookmarked or shared.
  const params = useSearchParams();
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [shown, setShown] = useState(PAGE_SIZE);
  const get = (key: string) => params.get(key) ?? "";
  const search = get("q");
  const subject = get("subject");
  const chapter = get("chapter");
  const topic = get("topic");
  const year = get("year");
  const marks = get("marks");
  const difficulty = get("difficulty");
  const type = get("type");

  // Years, marks and types are offered only where the chosen subject (or the chosen chapter's subject) has questions.
  const scope = subject || subjectOf(chapter);
  const pool = inSubject(scope);
  const examYears = [...new Set(pool.flatMap((q) => (q.year ? [q.year] : [])))].sort((a, b) => b - a);
  // A year can hold a specimen paper in one subject and a board paper in the other.
  const yearLabel = (y: number) => {
    const papers = pool.filter((q) => q.year === y);
    if (papers.every((q) => q.specimen)) return `${y} specimen`;
    const specimens = subjects.filter((s) => papers.some((q) => q.specimen && subjectOf(q.chapterId) === s.id));
    return specimens.length ? `${y} (${specimens.map((s) => s.name).join(", ")}: specimen)` : String(y);
  };
  const marksList = [...new Set(pool.map((q) => q.marks))].sort((a, b) => a - b);
  const types = [...new Set(pool.map((q) => q.type))].sort();

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    setShown(PAGE_SIZE);
    window.history.replaceState(null, "", next.size ? `?${next}` : window.location.pathname);
  };

  // Drops a year, marks or type the new subject does not have, so switching cannot leave a hidden filter on.
  const changeSubject = (value: string) => {
    const next = inSubject(value);
    update({
      subject: value,
      chapter: "",
      topic: "",
      ...(year !== "sample" && !next.some((q) => String(q.year) === year) && { year: "" }),
      ...(!next.some((q) => String(q.marks) === marks) && { marks: "" }),
      ...(!next.some((q) => q.type === type) && { type: "" }),
    });
  };

  const needle = search.trim().toLowerCase();
  const matches = questions
    .filter(
      (q) =>
        (!subject || chapterById.get(q.chapterId)!.subject === subject) &&
        (!chapter || q.chapterId === chapter) &&
        (!topic || q.topicId === topic) &&
        (!year || (year === "sample" ? q.sample : q.year === Number(year))) &&
        (!marks || q.marks === Number(marks)) &&
        (!difficulty || q.difficulty === difficulty) &&
        (!type || q.type === type) &&
        (!needle ||
          [q.text, ...(q.options ?? []), chapterById.get(q.chapterId)?.name, topicById.get(q.topicId)?.name]
            .join(" ")
            .replace(/\\[a-zA-Z]+|[{}|$\\]/g, " ")
            .replace(/\s+/g, " ")
            .toLowerCase()
            .includes(needle)),
    );
  // One year reads like the paper itself, one subject at a time; otherwise questions are grouped by chapter, newest first.
  const results = year
    ? [...matches].sort(
        (a, b) =>
          subjectOf(a.chapterId).localeCompare(subjectOf(b.chapterId)) ||
          paperOrder.compare(a.questionNumber ?? "", b.questionNumber ?? ""),
      )
    : [...matches].sort(
        (a, b) =>
          chapterById.get(a.chapterId)!.subject.localeCompare(chapterById.get(b.chapterId)!.subject) ||
          chapterById.get(a.chapterId)!.number - chapterById.get(b.chapterId)!.number ||
          (b.year ?? 0) - (a.year ?? 0),
      );

  // The whole list is long, so it is drawn a page at a time. Printing shows everything.
  const printAll = () => {
    setShown(results.length);
    setTimeout(() => window.print(), 100);
  };
  const allOpen = results.length > 0 && results.every((q) => open.has(q.id));
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(results.map((q) => q.id)));
  const toggle = (id: string) => {
    const next = new Set(open);
    if (!next.delete(id)) next.add(id);
    setOpen(next);
  };

  return (
    <>
      {results.some((q) => q.sample) && (
        <p className="mb-5 rounded-xl border border-amber-line bg-amber-soft px-4 py-3 text-sm text-amber-ink">
          Questions marked <strong>SAMPLE</strong> are practice questions, not from any board paper. They fill topics that
          have no board question here yet.
        </p>
      )}

      <nav aria-label="Browse by year" className="no-print mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-muted">By year</span>
        {examYears.map((y) => (
          <button
            key={y}
            type="button"
            aria-pressed={year === String(y)}
            className={`rounded-full border px-3 py-1 text-sm ${year === String(y) ? "border-accent bg-accent-soft font-medium text-accent-strong" : "border-line text-muted hover:border-accent hover:text-ink"}`}
            // A year starts a fresh view, so an earlier topic choice cannot leave it empty.
            onClick={() => update({ year: year === String(y) ? "" : String(y), subject: scope, chapter: "", topic: "", q: "", marks: "", difficulty: "", type: "" })}
          >
            {yearLabel(y)}
          </button>
        ))}
      </nav>

      <div className="card no-print p-5 sm:p-6">
        <label className="block text-sm font-medium">
          Search
          <span className="relative mt-1.5 block">
            <Search size={16} className="absolute left-3 top-3.5 text-muted" aria-hidden />
            <input
              type="search"
              className="field pl-9! font-normal"
              placeholder="Try “dividend” or “tangent”"
              value={search}
              onChange={(e) => update({ q: e.target.value })}
            />
          </span>
        </label>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <Select
            label="Subject" all="All subjects" value={subject}
            onChange={changeSubject}
            options={subjects.map((s) => ({ value: s.id, label: s.name }))}
          />
          <Select
            label="Chapter" all="All chapters" value={chapter}
            onChange={(value) => update({ chapter: value, topic: "" })}
            options={subjects.filter((s) => !subject || s.id === subject).flatMap((s) => chaptersOf(s.id)).map((c) => ({ value: c.id, label: c.name }))}
          />
          <Select
            label="Topic" all="All topics" value={topic}
            onChange={(value) => update({ topic: value, ...(value && { chapter: topicById.get(value)!.chapterId }) })}
            options={topics.filter((t) => (!chapter || t.chapterId === chapter) && (!subject || chapterById.get(t.chapterId)!.subject === subject)).map((t) => ({ value: t.id, label: t.name }))}
          />
          <Select
            label="Year" all="All years" value={year}
            onChange={(value) => update({ year: value })}
            options={[
              ...examYears.map((y) => ({
                value: String(y),
                label: `${yearLabel(y)} · ${plural(pool.filter((q) => q.year === y).length, "question")}`,
              })),
              ...(pool.some((q) => q.sample) ? [{ value: "sample", label: "Sample questions" }] : []),
            ]}
          />
          <Select
            label="Marks" all="All marks" value={marks}
            onChange={(value) => update({ marks: value })}
            options={marksList.map((m) => ({ value: String(m), label: plural(m, "mark") }))}
          />
          <Select
            label="Difficulty" all="All levels" value={difficulty}
            onChange={(value) => update({ difficulty: value })}
            options={["Easy", "Medium", "Hard"].map((d) => ({ value: d, label: d }))}
          />
          <Select
            label="Question type" all="All types" value={type}
            onChange={(value) => update({ type: value })}
            options={types.map((t) => ({ value: t, label: t }))}
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <p className="mr-auto text-sm font-medium text-muted" aria-live="polite">
            {results.length} of {plural(questions.length, "question")}
          </p>
          <button className="btn" onClick={() => window.history.replaceState(null, "", window.location.pathname)}>
            <RotateCcw size={15} aria-hidden /> Reset filters
          </button>
          <button className="btn" onClick={toggleAll} disabled={!results.length}>
            {allOpen ? <EyeOff size={15} aria-hidden /> : <Eye size={15} aria-hidden />}
            {allOpen ? "Hide all solutions" : "Show all solutions"}
          </button>
          <button className="btn" onClick={printAll} disabled={!results.length}>
            <Printer size={15} aria-hidden /> Print questions
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {results.slice(0, shown).map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            solution={solutionById.get(q.id)}
            chapterName={chapterById.get(q.chapterId)!.name}
            topicName={topicById.get(q.topicId)!.name}
            open={open.has(q.id)}
            onToggle={() => toggle(q.id)}
          />
        ))}
        {results.length > shown && (
          <button className="btn no-print mx-auto flex" onClick={() => setShown(shown + PAGE_SIZE)}>
            Show more ({results.length - shown} left)
          </button>
        )}
        {!results.length && (
          <p className="card p-10 text-center text-muted">No questions match these filters. Try resetting them.</p>
        )}
      </div>
    </>
  );
}
