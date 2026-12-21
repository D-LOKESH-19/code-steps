import { fmt } from "../lib/format.js";

// A vertical pile. The last item is the top.
export default function StackView({ name, items, flash }) {
  return (
    <figure className={`pile ${flash ? "flash" : ""}`}>
      <figcaption>{name} <span className="muted">(top is at the top)</span></figcaption>
      {items.length === 0 ? (
        <div className="muted">empty stack</div>
      ) : (
        <div className="pile-items">
          {items.map((v, i) => (
            <div key={`${i}-${fmt(v)}`} className={`pile-item ${i === items.length - 1 ? "top" : ""}`}>
              <span>{fmt(v)}</span>
              {i === items.length - 1 && <em>top</em>}
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
