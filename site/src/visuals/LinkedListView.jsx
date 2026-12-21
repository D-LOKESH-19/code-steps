import { fmt } from "../lib/format.js";

// A chain of circles with arrows, ending in None.
export default function LinkedListView({ name, values, flash }) {
  return (
    <figure className={`chain ${flash ? "flash" : ""}`}>
      <figcaption>{name}</figcaption>
      <div className="chain-scroll">
        <div className="chain-items">
          {values.map((v, i) => (
            <div key={`${i}-${fmt(v)}`} className="chain-node">
              <span className="circle">{fmt(v)}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </div>
          ))}
          <span className="none">None</span>
        </div>
      </div>
    </figure>
  );
}
