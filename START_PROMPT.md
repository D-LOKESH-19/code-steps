# Starting prompt: copy everything in the box and paste it into Claude

Unzip the folder first, open it in your agent (for example Claude Code), then paste:

```text
You are building a static learning website from the files in this folder.

First read, in this order: docs/agents.md, docs/planning.md, docs/data.md, runner/tracer.py, runner/worker.js, then data/index.json and one lesson file in data/q/. The questions/ folder has the same lessons as Markdown. Do not edit any of these files.

Build the site in a new folder called site/ using React with Vite, with small reusable components. It must build to static files. Copy data/ into site/public/data/:
- Home page with two separate sections, HackerRank and LeetCode, with search and Easy/Medium filters.
- Clicking a question opens a step-by-step lesson: Tools, Question, Type, Real-life example, Idea, Code (Python and Java tabs), Animation, Best/Average/Worst, Hints.
- Animation: code on the left with the current line glowing, live picture of arrays, pointers, stacks, linked lists and trees on the right, with Restart, Previous, Play/Pause, Next, speed and slider controls, driven by trace.steps.
- Students can type their own input (placeholders show an example), press Run, and watch every step, using the files in runner/. Copy them into site/public/runner/.
- Blue and white gradient with glassmorphism, smooth motion, works well on phone and laptop.

Start by telling me your plan in a few lines. Then build only the lesson page for "leetcode-easy-18-search-insert-position" and show me how to run it. Wait for my OK before building the rest.
```
