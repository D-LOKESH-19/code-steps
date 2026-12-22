import ArrayView from "./ArrayView.jsx";
import StackView from "./StackView.jsx";
import QueueView from "./QueueView.jsx";
import LinkedListView from "./LinkedListView.jsx";
import TreeView from "./TreeView.jsx";
import GridView from "./GridView.jsx";
import MapView from "./MapView.jsx";
import ValueChip from "./ValueChip.jsx";

const POINTER_NAMES = new Set(["i", "j", "k", "l", "r", "left", "right", "low", "high", "mid", "start"]);
// In a linked-list lesson these names hold plain arrays (input values, answers), not chains.
const ARRAY_NAMES = new Set(["values", "nums", "arr", "items", "tokens", "out", "res", "result", "pairs"]);
const STACK_NAMES = new Set(["stack", "inbox", "outbox"]);
const TREE_NAMES = new Set(["root", "node", "p", "q", "a", "b", "x", "y", "n", "first", "second", "prev", "last", "cur", "curr"]);
const isPrim = (x) => x === null || ["number", "string", "boolean"].includes(typeof x);
const isPrimList = (v) => Array.isArray(v) && v.every(isPrim);
const isRows = (v) => Array.isArray(v) && v.length > 0 && v.every(Array.isArray);
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// Decides how to draw each variable (docs/data.md). kind: "tree" | "linked" | "other", from the lesson's data structure.
export function pickView(name, v, kind) {
  if (kind === "tree" && TREE_NAMES.has(name) && isPrimList(v) && v.length) return "tree";
  if (kind === "linked" && isPrimList(v) && v.length && !ARRAY_NAMES.has(name)) return "chain";
  if (STACK_NAMES.has(name) && Array.isArray(v)) return "stack";
  if ((name === "queue" || (name === "q" && kind !== "tree")) && Array.isArray(v)) return "queue";
  if (isPrimList(v)) return "array";
  if (isRows(v)) return "grid";
  if (isObject(v)) return "map";
  return "chip";
}

export function kindOf(dataStructure = "") {
  const d = dataStructure.toLowerCase();
  return d.includes("tree") ? "tree" : d.includes("linked") ? "linked" : "other";
}

export default function VarsView({ vars, changed, stepKey, kind = "other" }) {
  const names = Object.keys(vars);
  const views = Object.fromEntries(names.map((n) => [n, pickView(n, vars[n], kind)]));
  const main = names.find((n) => views[n] === "array");
  const pointers = main
    ? names
        .filter((n) => POINTER_NAMES.has(n) && views[n] === "chip" && Number.isInteger(vars[n]) && vars[n] >= 0 && vars[n] < vars[main].length)
        .map((n) => ({ name: n, index: vars[n] }))
    : [];

  const draw = (n) => {
    const flash = changed.includes(n);
    const key = `${n}-${flash ? stepKey : "same"}`;
    const props = { name: n, flash };
    const v = vars[n];
    switch (views[n]) {
      case "tree": return <TreeView key={key} {...props} values={v} />;
      case "chain": return <LinkedListView key={key} {...props} values={v} />;
      case "stack": return <StackView key={key} {...props} items={v} />;
      case "queue": return <QueueView key={key} {...props} items={v} />;
      case "array": return <ArrayView key={key} {...props} values={v} pointers={n === main ? pointers : []} />;
      case "grid": return <GridView key={key} {...props} rows={v} />;
      case "map": return <MapView key={key} {...props} entries={Object.entries(v)} />;
      default: return null;
    }
  };

  const chips = names.filter((n) => views[n] === "chip");
  return (
    <div className="vars">
      {names.filter((n) => views[n] !== "chip").map(draw)}
      {chips.length > 0 && (
        <div className="chips">
          {chips.map((n) => {
            const flash = changed.includes(n);
            return <ValueChip key={`${n}-${flash ? stepKey : "same"}`} name={n} value={vars[n]} flash={flash} />;
          })}
        </div>
      )}
    </div>
  );
}
