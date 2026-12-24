# ICSE at Ease

ICSE Class 10 Mathematics and Physics: formula flashcards and a chapter-wise, topic-wise question bank.
Next.js, TypeScript, Tailwind CSS and Lucide. No database, login or backend.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. To deploy, push this folder to GitHub and import it in Vercel (no settings needed).

## Content

All content is in `data/`. `npm run validate` checks it (it also runs before every build).

The Formula Sheet is in `content/sheets/`, one Markdown file per chapter, named after the chapter id, with maths between `$` signs.
In `data/` files, write a fraction as `{{top|bottom}}` so it is stacked rather than written with `/`.

| File | What it holds |
| --- | --- |
| `chapters.json` | Chapters and their unit |
| `topics.json` | Topics, each linked to a chapter |
| `formulas.json` | Flashcards |
| `questions.json` | Questions |
| `solutions.json` | Step-by-step solutions, linked by `questionId` |

Physics has the board papers from 2016 to 2020, 2022 (Semester 2 only) and 2023 to 2026, and the 2027 specimen
paper, with solutions written for this site rather than taken from a marking scheme. Apart from 2023, the question
text came from a transcription, not the printed papers, the diagrams were redrawn for this site, and one
question from 2018, 10(a), is left out until its diagram is checked. Chemistry has the 2027 specimen and the 2024 to 2026 papers. Its questions and answers follow text supplied to
the project, the explanations were rewritten, and all marks are estimates. Maths has the 2027 and 2022 specimen papers and the board papers from 2010 to 2020 and 2023 to
2026. The Maths solutions for 2010 to 2020 and 2022 are from icsecbsemath.com. Questions on topics
that are no longer in the syllabus are left out, and their topic, difficulty and hints were assigned
automatically. Question totals for 2023 to 2026 and the 2027 specimen are as printed on the papers,
and every split of marks between steps is an estimate, not CISCE's marking scheme. The 2027 diagrams were
redrawn for this site, not taken from the CISCE paper itself.
Check the chapter list against the current CISCE syllabus for your exam year.

### Adding Physics flashcards

The Physics chapters are in `chapters.json`. Add each card to `formulas.json`
with the chapter's `id` as `chapterId`:

```json
{ "id": "phy-force-1", "chapterId": "phy-force", "name": "Front of the card", "formula": "Back of the card", "variables": [{ "symbol": "F", "meaning": "what it stands for" }] }
```

`variables` can be `[]`; `explanation` and `example` are optional.
Chapter ids: `phy-units`, `phy-force`, `phy-work-energy-power`, `phy-machines`, `phy-refraction`, `phy-lens`,
`phy-sound`, `phy-current`, `phy-household-circuits`, `phy-calorimetry`.

### Adding a real previous year question

Add to `questions.json` (only after checking it against the original paper):

```json
{
  "id": "unique-id",
  "chapterId": "shares",
  "topicId": "dividend",
  "sample": false,
  "year": 0,
  "paperSource": "ICSE Mathematics board paper, session ...",
  "questionNumber": "...",
  "marks": 3,
  "difficulty": "Medium",
  "type": "Short Answer",
  "text": "Exact wording from the paper"
}
```

Set `year` to the examination year. For MCQs add `"options": ["...", "..."]`.

Then add its solution to `solutions.json`:

```json
{
  "questionId": "unique-id",
  "steps": [
    {
      "working": "Mathematical working",
      "formula": "Formula used",
      "explanation": "Why this step",
      "importantManipulation": "Optional: highlights the step in amber",
      "commonMistake": "Optional"
    }
  ],
  "answer": "Final answer"
}
```

Optional fields: `table` (rows of cells), `image` (file in `public/figures`) and `note`.

Write maths in plain Unicode (x², √, θ). Matrices are written as `[[1, 2], [3, 4]]`.

Board papers are CISCE material. Check that you may reproduce them before publishing them.
