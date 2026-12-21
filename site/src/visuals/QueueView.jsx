import { fmt } from "../lib/format.js";

// A horizontal line. The first item is the front.
export default function QueueView({ name, items, flash }) {
  return (
    <figure className={`queue ${flash ? "flash" : ""}`}>
      <figcaption>{name} <span className="muted">(front is on the left)</span></figcaption>
      {items.length === 0 ? (
        <div className="muted">empty queue</div>
      ) : (
        <div className="queue-scroll">
          <div className="queue-items">
            {items.map((v, i) => (
              <div key={`${i}-${fmt(v)}`} className="queue-item">
                <span className="q-val">{fmt(v)}</span>
                <em>{i === 0 ? "front" : i === items.length - 1 ? "back" : ""}</em>
              </div>
            ))}
          </div>
        </div>
      )}
    </figure>
  );
}
