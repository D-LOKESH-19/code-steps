# Coding Lessons

An interactive, static web app for learning **121 coding problems** step by step with live code-and-data animations, side-by-side Python & Java solutions, and an in-browser Python runner for custom inputs. Built with React 18 and Vite — no backend, database, or login required.

> **Built by Team Innovix** · For custom websites/apps, tuitions, or collaborations, see the **Contact** section below.

---

## What's Inside

The platform organizes lessons into three tracks plus a quick-reference revision page:

| Track | Route | Count | Organization |
|---|---|---|---|
| **HackerRank** | `#/hackerrank` | **33** | 15 Easy · 18 Medium |
| **LeetCode** | `#/leetcode` | **37** | 15 Easy · 22 Medium |
| **Hands-on** | `#/handson` | **51** | 7 skill-sheet groups |
| **Revise** | `#/revise` | — | Python vs. Java built-in functions cheat sheet |

### Hands-on Groups (51 lessons)
| Group | Lessons |
|---|---|
| Arrays & Lists | 2 |
| Stacks & Queues | 6 |
| Linked Lists | 3 |
| Searching & Sorting | 5 |
| String & Pattern Matching | 9 |
| Algorithmic Paradigms | 17 |
| Maths & More | 9 |

---

## Key Features

- **9-Step Guided Lesson Flow** (progress saved per lesson in `localStorage`):
  1. **Tools** — prerequisite concepts with Python & Java snippets
  2. **Question** — problem statement
  3. **Type** — topic, data structure, method, time & space complexity chips
  4. **Real-life example** — relatable story + text diagram
  5. **Idea** — core intuition before reading code
  6. **Code** — full runnable Python and Java programs with tabs, syntax highlighting, and copy button
  7. **Animation** — synchronized code-line highlight + data structure visualizers + step controls (Restart, Prev, Play/Pause, Next, speed `0.5x` / `1x` / `2x`, slider, keyboard arrows)
  8. **Best / Average / Worst** — complexity case cards
  9. **Hints** — when to use, clue words, pitfalls, common mistakes, and "Mark as learnt" toggle
- **Data Structure Visualizers** (`site/src/visuals/`): arrays with pointer arrows, strings, stacks, queues, linked lists, trees, grids, dictionaries/maps, and variable chips with change highlights.
- **Try Your Own Input (In-Browser Python)**:
  - Lazy-loads **Pyodide** inside a Web Worker (`runner/worker.js` + `runner/tracer.py`) only when the learner interacts with the input panel.
  - Supports custom input validation, example placeholders, a "Guess the answer" prompt, a **5-second execution timeout** (auto-restarts worker), and a **2,000-step trace limit**.
  - Java is never executed — during custom Python runs, Java lines stay synchronized via `java_line` mappings.
- **Search & Multi-Filter Discovery**: filter by keyword, difficulty (`Easy` / `Medium`), Hands-on group, topic, and auto-tagged problem type (`Array`, `String`, `Linked List`, `Stack`, `Queue`, `Tree`, `Graph`, `Heap`, `Dictionary`, `Set`, `Grid`, `DP Table`, `Numbers`).
- **Revision Cheat Sheet (`#/revise`)**: searchable, star-rated (⭐–⭐⭐⭐) Python vs. Java built-in functions guide with a "Do not confuse these first" comparison table, Java setup tab, and `localStorage` revision progress.
- **Static & Lightweight**: uses `HashRouter` and `base: "./"` so the built app runs cleanly from any static host or subpath. Lazy-loads both the `#/revise` page and the animation/Pyodide section; fetches each lesson JSON only when opened.
- **Accessible & Responsive**: mobile-first layout, keyboard-friendly controls, skip link, visible focus states, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Frontend:** React 18, React Router v6 (`HashRouter`), plain CSS with CSS variables & glassmorphism theme
- **Build tool:** Vite 6
- **In-browser Python execution:** Pyodide (`cdn.jsdelivr.net/pyodide/v314.0.8/full/`) via Web Worker
- **Persistence:** Browser `localStorage` (last lesson, current step, learnt status, revised cards, visitor flag)
- **Visitor counter (optional):** Free counter API (`abacus.jasoncameron.dev`) — fails silently offline or if blocked

---

## Quick Start

### Prerequisites
- **Node.js** 18+ and **npm**
- **Python 3** (only needed if you regenerate `types.json` after editing lesson data)
- Internet connection the first time a learner uses **Try your own input** (to download Pyodide from jsDelivr)

### Run Locally
```bash
cd site
npm install
npm run dev
```
Open `http://localhost:5173`.

### Production Build & Preview
```bash
cd site
npm run build      # outputs static files to site/dist/
npm run preview    # preview the built site locally
```

---

## Project Structure

```text
coding-lessons-kit/
├── data/                        # Source data for the 70 HackerRank + LeetCode lessons
│   ├── index.json               # Lesson list metadata (id, title, site, level, number, topic, time, assumed)
│   └── q/<id>.json              # Full lesson content, code, pre-recorded trace, cases, hints, run spec
├── questions/                   # Same HackerRank + LeetCode lessons as readable Markdown
│   ├── INDEX.md
│   ├── builtin_functions.md     # Source Markdown for Python vs. Java built-in functions
│   ├── hackerrank/
│   └── leetcode/
├── handson/                     # Source data, Markdown, runner & docs for the 51 Hands-on lessons
│   ├── data/
│   ├── questions/
│   ├── runner/
│   └── docs/
├── runner/                      # In-browser Python tracer (copied to site/public/runner/)
│   ├── tracer.py                # Safe input validation + step-by-step execution tracer
│   └── worker.js                # ES module Web Worker loading Pyodide + tracer.py
├── docs/                        # Project specs & contributor guides
│   ├── agents.md                # Hard rules and architecture goals
│   ├── data.md                  # Lesson JSON schema, step format, visualization & custom-input rules
│   └── planning.md              # Page layout, design tokens, and component plan
└── site/                        # The React + Vite website
    ├── index.html
    ├── vite.config.js           # base: "./" for static hosting anywhere
    ├── package.json
    ├── scripts/
    │   └── make-types.py        # Generates site/public/data/types.json from lesson data_structure fields
    ├── public/
    │   ├── data/                # Runtime data served by the app (121 total lessons)
    │   │   ├── index.json       # 70 HackerRank + LeetCode index
    │   │   ├── handson.json     # 51 Hands-on index + 7 groups
    │   │   ├── types.json       # Generated problem-type tags for filtering
    │   │   └── q/<id>.json      # All 121 lesson files
    │   └── runner/              # Runtime copy of tracer.py and worker.js
    └── src/
        ├── App.jsx              # Hash routes: /, /revise, /:site, /q/:id
        ├── main.jsx
        ├── content/
        │   └── builtin_functions.md  # Bundled via ?raw for #/revise
        ├── pages/               # HomePage, ListPage, LessonPage, RevisePage
        ├── components/          # Reusable UI cards, filters, stepper, code block, player, input panel
        ├── visuals/             # ArrayView, StackView, QueueView, LinkedListView, TreeView, GridView, MapView, VarsView, ValueChip
        ├── hooks/               # useIndex, useQuestion, usePlayer, usePythonRunner, useRevised, useName, useMedia, useVisitorCount
        ├── lib/                 # format, highlight, md renderer, reviseParser, storage helpers
        └── styles/              # theme.css, components.css
```

---

## Routes

| Route | Page | Description |
|---|---|---|
| `#/` | `HomePage` | Track cards (HackerRank, LeetCode, Hands-on), search/filter bar, HackerRank & LeetCode lists, "continue where you left off" greeting |
| `#/hackerrank` | `ListPage` | All 33 HackerRank questions with level, topic, and problem-type filters |
| `#/leetcode` | `ListPage` | All 37 LeetCode questions with level, topic, and problem-type filters |
| `#/handson` | `ListPage` | All 51 Hands-on lessons grouped into 7 skill-sheet categories |
| `#/q/:id` | `LessonPage` | Full 9-step lesson, animation player, and custom-input runner |
| `#/revise` | `RevisePage` | Python vs. Java built-in functions reference with star & search filters |

---

## Contributor & Collaboration Workflow

Because the repo keeps source content alongside the static app's `site/public/` directory, follow these sync rules when making changes:

1. **Adding or editing a lesson:**
   - Update the source JSON in `data/q/<id>.json` (or `handson/data/q/<id>.json`) and its index file (`data/index.json` or `handson/data/index.json`).
   - Update the matching Markdown file in `questions/` (or `handson/questions/`) so readable docs stay in sync.
   - Copy the updated JSON files into `site/public/data/` (and `site/public/data/q/`).
   - Regenerate problem-type tags:
     ```bash
     python site/scripts/make-types.py
     ```
   - See [docs/data.md](docs/data.md) for the exact lesson JSON schema, step format, and `run` specification.

2. **Updating the Python runner:**
   - Edit `runner/tracer.py` or `runner/worker.js`.
   - Copy the updated file(s) into `site/public/runner/` (keep `tracer.py` next to `worker.js`).

3. **Updating the Revise cheat sheet:**
   - Edit `questions/builtin_functions.md` and copy the changes to `site/src/content/builtin_functions.md`.

4. **Design & code guidelines:**
   - Review [docs/agents.md](docs/agents.md) and [docs/planning.md](docs/planning.md) before adding pages or changing UI conventions.
   - Do not rewrite Python solutions in JavaScript or use `eval` on user input — always run custom inputs through `runner/worker.js` and `runner/tracer.py`.
   - Keep explanations beginner-friendly and preserve code comments exactly as written.
   - Test changes at both **360px** (mobile) and **1280px** (desktop) widths, checking an array, linked list, tree, and recursion lesson with zero console errors.

5. **Forking note — visitor counter:**
   - `site/src/hooks/useVisitorCount.js` points to the shared `abacus.jasoncameron.dev` namespace `coding-lessons-7166c29eedd3`. If you deploy a separate fork and want your own counter, change `NAMESPACE` in that file.

---

## Deployment

`npm run build` outputs a self-contained static bundle in `site/dist/` (with `base: "./"` and hash routing), ready for:
- **GitHub Pages** — publish `site/dist/`
- **Netlify / Vercel / Cloudflare Pages** — set root directory to `site`, build command to `npm run build`, and publish/output directory to `dist`

---

## Contact

Developed by **Team Innovix** — custom portfolios, landing pages, web applications, software, and coding tuitions/classes.

- **Email:** `dlokesh192024@gmail.com`
- **WhatsApp:** `+91 79755 63125`
