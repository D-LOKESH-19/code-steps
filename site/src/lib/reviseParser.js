// Turns questions/builtin_functions.md into data. Nothing is rewritten: text and code are kept as written.
// "## " = a tab, "### " = a function card (stars in the title = priority).

const FENCE = /^```/;

// Split lines at headings of the given prefix, but never inside a code fence.
function splitAt(lines, prefix) {
  const parts = [{ head: null, lines: [] }];
  let fenced = false;
  for (const line of lines) {
    if (FENCE.test(line)) fenced = !fenced;
    if (!fenced && line.startsWith(prefix)) parts.push({ head: line.slice(prefix.length).trim(), lines: [] });
    else parts[parts.length - 1].lines.push(line);
  }
  return parts;
}

const cells = (row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

function parseTable(lines) {
  const rows = lines.filter((l) => l.trim().startsWith("|")).map(cells);
  return { header: rows[0], rows: rows.slice(2) }; // rows[1] is the |---| line
}

function parseCard(head, lines, tab, n) {
  const stars = (head.match(/⭐/g) || []).length;
  const title = head.replace(/⭐/g, "").trim();
  const card = { id: `${tab}::${title}::${n}`, tab, title, stars, desc: [], blocks: [], note: [], after: [] };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const label = line.match(/^\*\*(.+)\*\*$/);
    if (label && FENCE.test(lines[i + 1] || "")) {
      const lang = lines[i + 1].replace(/^```/, "").trim();
      const code = [];
      i += 2;
      while (i < lines.length && !FENCE.test(lines[i])) code.push(lines[i++]);
      card.blocks.push({ label: label[1], lang, code: code.join("\n") });
    } else if (line.startsWith(">")) {
      card.note.push(line.replace(/^>\s?/, ""));
    } else if (line.trim()) {
      (card.blocks.length ? card.after : card.desc).push(line.trim());
    }
  }
  const pick = (l) => card.blocks.find((b) => b.label === l)?.code;
  card.python = pick("Python");
  card.java = pick("Java");
  card.outputs = card.blocks.filter((b) => b.label !== "Python" && b.label !== "Java");
  return card;
}

export function parseRevise(md) {
  const lines = md.split(/\r?\n/);
  const [intro, ...sections] = splitAt(lines, "## ");
  const text = intro.lines.filter((l) => l.trim() && !l.startsWith("# ")).map((l) => l.trim());
  const result = {
    title: (intro.lines.find((l) => l.startsWith("# ")) || "# Revise before you start").slice(2).trim(),
    description: text[0] || "",
    legend: text[1] || "",
    confuse: null,
    javaSetup: null,
    tabs: [],
  };
  let n = 0;
  for (const s of sections) {
    if (/^Do not confuse/i.test(s.head)) {
      result.confuse = { name: s.head, ...parseTable(s.lines) };
    } else if (/^Java setup/i.test(s.head)) {
      const fence = s.lines.findIndex((l) => FENCE.test(l));
      const end = s.lines.findIndex((l, i) => i > fence && FENCE.test(l));
      result.javaSetup = {
        name: s.head,
        text: s.lines.slice(0, fence).filter((l) => l.trim()).map((l) => l.trim()),
        code: s.lines.slice(fence + 1, end).join("\n"),
      };
    } else {
      const parts = splitAt(s.lines, "### ").slice(1);
      result.tabs.push({ name: s.head, cards: parts.map((c) => parseCard(c.head, c.lines, s.head, n++)) });
    }
  }
  return result;
}

// Search in the name, the description and the code (Python and Java).
export function cardMatches(card, query) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = [card.title, ...card.desc, card.python || "", card.java || ""].join("\n").toLowerCase();
  return words.every((w) => hay.includes(w));
}
