# data.md: data format (Hands-on)

Hands-on lessons use the same shape as the existing ones, with these differences:
- `site` is `"handson"`; `level` and `group` are the group key (`arrays`, `strings`, ...)
- extra field `sheet_no`; `run.limits` may be present
- the list file is `handson/data/index.json` (copy it to `public/data/handson.json`) and also has `groups: [{key, title, order}]`
- markdown is in `questions/<group>/*.md`

## Where the data is
- `data/handson.json` (from `handson/data/index.json`): list and search.
- `data/q/<id>.json`: one full lesson. Fetch it only when the student opens it.

All were generated from one source. If you change a lesson later, change both.

Fetch with `` `${import.meta.env.BASE_URL}data/q/${id}.json` ``.

## Shape of one lesson file
```json
    {
      "id": "leetcode-easy-18-search-insert-position",
      "title": "Search Insert Position",
      "site": "leetcode",              // or "hackerrank"
      "level": "easy",                 // or "medium"
      "number": 18,                    // number inside its level
      "topic": "Binary search",
      "data_structure": "Sorted array",
      "method": "Cut the list in half",
      "time": "O(log n)",
      "space": "O(1)",
      "assumed": false,
      "question": "text with **bold** and `code`",
      "story": "real-life example",
      "diagram": "plain text, show in a monospace block",
      "idea": "text",
      "tools": [{"name": "", "what": "", "why": "", "python": "", "java": ""}],
      "code": {"python": "full runnable program", "java": "full runnable program"},
      "trace": {
        "input": {"nums": [10, 20, 30], "target": 35},
        "output": "3",
        "complete": true,
        "steps": [
          {"step": 1, "function": "search_insert", "py_line": 2, "java_line": 5,
           "code": "low, high = 0, len(nums) - 1", "explain": "search the full list",
           "vars": {"low": 0, "high": 6}, "changed": ["low", "high"]}
        ]
      },
      "cases": [{"name": "Best", "input": {}, "output": "3", "why": "", "time": "O(1)"}],
      "hints": {"use_when": "", "clue_words": "", "avoid_when": "", "common_mistake": "", "remember": ""}
    }
```
(The `//` notes above are only for explanation. The real file is plain JSON.)

Text fields use light Markdown (`**bold**`, `*italic*`, `` `code` ``). Escape HTML before rendering.

## How a step works
- `vars` is the state **after** the line has run.
- `py_line` is the line number (starting at 1) inside `code.python`.
- `java_line` is the matching line inside `code.java`. It can be `null`: then keep the last Java highlight and still show `explain`.
- `function` changes in recursion. Show it as a small "call" label.
- Some traces are long (hundreds of steps), so use the slider and speed control.

## How to draw the variables
Work it out from each value in `vars`:

| Value | Draw as |
|---|---|
| list of numbers or text | row of boxes with index numbers |
| number named `i, j, k, l, r, left, right, low, high, mid, start` | arrow under the box with that index, if it is inside the list |
| name `stack` | vertical pile, top is last |
| name `queue` or `q` | horizontal line, front is first |
| list of lists | grid |
| object (dictionary) | two-column key and value table |
| name `head, tail, slow, fast, node` with a list value, in a linked list question | chain of circles with arrows |
| tree question, names `root, node, p, q, a, b` with a list value | level order list (`null` = no child): draw as a tree |
| anything else | name and value chip |

Flash the names listed in `changed`. If unsure how to draw a value, use the chip.

Linked-list and tree values are snapshots of the part reachable from that variable.

## Custom input
Each question has a `run` object:

| Key | Meaning |
|---|---|
| `fn`, `source`, `sig` | the Python function, its code and its types |
| `inputs` | list of `{name, type, example, placeholder}` |
| `rule` | the input rule in simple words |
| `check` | Python test for the rule (used by `tracer.py`) |
| `java_lines`, `line_offset` | used to highlight the matching code lines |

Pass `question.run` to the worker unchanged, with the typed text:

```js
const worker = new Worker(`${import.meta.env.BASE_URL}runner/worker.js`, { type: "module" });
worker.onmessage = ({ data }) => { /* data.ready, data.result or data.error */ };
worker.postMessage({ id: 1, run: question.run, typed: { nums: "5, 8, 12, 20", target: "9" } });
```
`worker.js` loads `tracer.py` from its own folder.

Result: `{ok: true, output, complete, steps}` (steps have the same shape as `trace.steps`), or `{ok: false, field, error}`. If `complete` is false, the run passed 2000 steps: show the steps and say the input is too big.

| Type | Student types |
|---|---|
| `int` | `9` |
| `int[]`, `list` | `1, 2, 3` |
| `str` | `abcab` |
| `str[]` | `mango, mandarin` |
| `int[][]` | `[1,3], [2,6]` |
| `tree` | `3, 9, 20, null, null, 15, 7` |
