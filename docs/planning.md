# planning.md: website plan

## Pages
| Page | What it has |
|---|---|
| Home | Title, two big cards (HackerRank, LeetCode), search box, question counts |
| Question list | Cards with number, title, level, topic. Filters: Easy / Medium, topic |
| Question | The lesson, one section at a time |

Use hash routes (`#/leetcode`, `#/q/<id>`) so it works on any static host.

## Question page: read like a lesson
A progress bar with these steps. Each click on **Next** shows the next one. Students can also jump to any step.

1. **Tools** (`tools`): one card each with what, why, Python and Java tabs
2. **Question** (`question`)
3. **Type** (`topic`, `data_structure`, `method`, `time`, `space`) as small chips
4. **Real-life example** (`story`, `diagram`)
5. **Idea** (`idea`)
6. **Code** (`code.python`, `code.java`) with tabs, syntax colours and a copy button
7. **Animation** (`trace`), see below
8. **Cases** (`cases`): three cards for Best, Average, Worst
9. **Hints** (`hints`)

Also add: Previous / Next question buttons, and "mark as learnt" saved in localStorage.

## Animation screen
Two panels (stacked on phones):

| Left: code | Right: what is happening |
|---|---|
| Code with the current line glowing | Picture of the data, variables, and the explanation of this step |

Controls: Restart, Previous, Play/Pause, Next, speed (0.5x, 1x, 2x), and a step slider. Arrow keys also work.

Motion: the line highlight slides, pointers glide between boxes, changed values flash, stack items drop in and pop out, tree nodes light up. Keep each move under 400 ms.

## Try your own input (on the animation screen)
- One input box for each entry in `run.inputs`, with `placeholder` shown inside the box. Show `run.rule` below the boxes.
- Buttons: **Run my input**, **Use example** (fills each box with `example`), **Reset** (back to the recorded trace).
- After a run, the same player shows every step, plus the final answer.
- Before the run, offer "Guess the answer" so students think first, then compare.
- Load Pyodide only when the student first touches an input box. Show "Getting Python ready...". It is a few MB and needs internet the first time.
- Stop the worker if a run takes more than 5 seconds, start a new one, and ask for a smaller input.
- Errors appear in red under the box named in `field`.

## Design: blue and white, glass effect
| Token | Value |
|---|---|
| Background | gradient `#EAF3FF` to `#FFFFFF` to `#CFE3FF` |
| Primary blue | `#1D4ED8` |
| Light blue | `#60A5FA` |
| Text | `#0F172A` |
| Glass card | `rgba(255,255,255,0.55)`, `backdrop-filter: blur(16px)`, 1px white border, soft blue shadow, radius 20px |
| Code area | solid dark navy `#0B1B3A` for readability |
| Fonts | Inter or system sans; JetBrains Mono for code |

Add two or three soft blurred blue circles in the background so the glass effect can be seen. Provide a solid card colour where `backdrop-filter` is not supported.

## Tech
React + Vite, React Router with `HashRouter`, plain CSS modules, CSS transitions for motion. Set `base: "./"` in `vite.config.js`.

## Reusable components
| Component | Used for |
|---|---|
| `GlassCard` | every panel and card |
| `QuestionCard`, `FilterBar` | home and list pages |
| `LessonStepper` | lesson progress and Next / Previous |
| `CodeBlock` | Python / Java tabs, line highlight, copy |
| `ToolCard`, `CaseCard`, `HintList` | lesson sections |
| `Player`, `PlayerControls` | animation |
| `ArrayView`, `StackView`, `QueueView`, `LinkedListView`, `TreeView`, `GridView`, `MapView`, `ValueChip` | pictures of variables |
| `InputPanel` | the student's own input |

Hooks: `useQuestion(id)`, `usePlayer(steps)`, `usePythonRunner()`.

## Good UX
- Show a loading skeleton while a lesson loads, and a friendly message if it fails.
- Remember the student's last lesson and step.
- Big touch buttons (at least 44px) and visible keyboard focus.

## Build phases
1. Vite setup, theme, router, data loading
2. Home and list pages
3. Lesson components
4. Player and variable pictures
5. Custom input with the Python runner
6. Phone layout, accessibility, testing
7. Publish `dist/` (GitHub Pages, Netlify or Vercel)

## Folder layout
```text
📁 site
 ├─ 📄 vite.config.js
 ├─ 📁 public
 │   ├─ 📁 data      (copy of data/: index.json and q/)
 │   └─ 📁 runner    (tracer.py, worker.js)
 └─ 📁 src
     ├─ 📁 components
     ├─ 📁 visuals
     ├─ 📁 pages
     └─ 📁 hooks
```
Run with `npm install` then `npm run dev`.
