# agents.md: rules for the AI agent building the website

## Goal
Build a **static** website where students learn 70 coding questions (33 HackerRank, 37 LeetCode) step by step, with animation.

## Read in this order
1. `docs/agents.md` (this file)
2. `docs/planning.md` (pages, design, build phases)
3. `docs/data.md` (data format, animation and custom input rules)
4. `runner/tracer.py` and `runner/worker.js` (run the student's own input)
5. `data/index.json` (question list) and `data/q/<id>.json` (one full lesson each)
6. `questions/` (the same content as readable Markdown, one file per question)

## Hard rules
- React 18+ with Vite, built to static files. No backend, database or login.
- Build small reusable components (see planning.md). Do not copy a page per question.
- Keep it light: no large UI kit; load each lesson only when opened; lazy load the animation player and Python runner.
- Show the content from `data/`. Do not rewrite, shorten or invent explanations, code or outputs.
- Keep HackerRank and LeetCode as two separate sections.
- Keep the code comments exactly as written.
- The default animation replays the recorded `trace.steps`.
- For the student's own input, use `runner/worker.js` and `runner/tracer.py` (Python in the browser with Pyodide). Do not rewrite the solutions in JavaScript and do not use `eval` on typed text.
- Java is never run. While a custom input plays, highlight Java using `java_line`.
- Where `assumed` is true, show the badge "Assumed version".
- Use simple English that a 10th-class student understands.
- Work on phones first, then laptops. No horizontal page scroll (code blocks may scroll inside).
- Keyboard accessible, readable contrast, and respect `prefers-reduced-motion`.
- `npm run build` must produce a working `dist/` folder. Explain how to run and publish it.

## How to work
1. Read all docs and check `data/index.json` lists 70 questions.
2. Tell the user your plan in a few lines.
3. Build one full question page first (`leetcode-easy-18-search-insert-position`) and show it.
4. After the user agrees, finish the other pages from the same template.
5. Test at 360px and 1280px width. Click through the animation of an array, a tree, a linked list and a recursion question.

## Done means
- All 70 questions open from the home page.
- Next, Previous, Play, Pause and Restart work, and the highlighted line matches the variables shown.
- Python and Java tabs both work.
- Custom input works, shows example placeholders, and explains wrong input in simple words.
- No errors in the browser console.
