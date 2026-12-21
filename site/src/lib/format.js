// Show a JSON value the way a Python learner expects to read it.
export function fmt(v) {
  if (v === null || v === undefined) return "None";
  if (v === true) return "True";
  if (v === false) return "False";
  if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]";
  if (typeof v === "object") return "{" + Object.entries(v).map(([k, x]) => `${k}: ${fmt(x)}`).join(", ") + "}";
  return String(v);
}
