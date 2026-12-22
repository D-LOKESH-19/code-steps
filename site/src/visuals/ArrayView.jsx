import { fmt } from "../lib/format.js";

const CELL = 52;
const GAP = 8;
const ROW_H = 26;
const COLORS = { low: "#1D4ED8", left: "#1D4ED8", l: "#1D4ED8", i: "#1D4ED8", start: "#1D4ED8",
                 high: "#C2410C", right: "#C2410C", r: "#C2410C", j: "#C2410C",
                 mid: "#047857", k: "#7E22CE" };

// A row of boxes with index numbers. `pointers` are [{name, index}] drawn as arrows that glide.
export default function ArrayView({ name, values, pointers = [], flash }) {
  // Pointers on the same box are stacked one under the other.
  const seen = {};
  const tags = pointers.map((p) => {
    const row = seen[p.index] || 0;
    seen[p.index] = row + 1;
    return { ...p, row };
  });
  const rows = Math.max(1, ...tags.map((t) => t.row + 1));
  const width = values.length * (CELL + GAP) - GAP;
  const hasPtr = new Set(pointers.map((p) => p.index));

  return (
    <figure className={`arrview ${flash ? "flash" : ""}`}>
      <figcaption>
        {name} <span className="muted">({values.length} {values.length === 1 ? "item" : "items"})</span>
      </figcaption>
      {values.length === 0 ? (
        <div className="muted">empty list</div>
      ) : (
        <div className="arr-scroll">
          <div className="arr" style={{ width }}>
            <div className="arr-row" style={{ gap: GAP }}>
              {values.map((v, i) => (
                <div key={i} className={`cell ${hasPtr.has(i) ? "ptr" : ""}`} style={{ width: CELL }}>
                  <span className={`cv ${fmt(v).length > 4 ? "long" : ""}`}>{fmt(v)}</span>
                  <span className="ci">{i}</span>
                </div>
              ))}
            </div>
            <div className="arr-ptrs" style={{ height: rows * ROW_H + 6 }}>
              {tags.map((t) => (
                <span
                  key={t.name}
                  className="ptag"
                  style={{ background: COLORS[t.name] || "#1D4ED8", transform: `translate(calc(${t.index * (CELL + GAP) + CELL / 2}px - 50%), ${t.row * ROW_H}px)` }}
                >
                  ▲ {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
