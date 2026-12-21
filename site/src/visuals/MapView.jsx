import { fmt } from "../lib/format.js";

// A dictionary as a two-column table of keys and values.
export default function MapView({ name, entries, flash }) {
  return (
    <figure className={`mapview ${flash ? "flash" : ""}`}>
      <figcaption>{name}</figcaption>
      {entries.length === 0 ? (
        <div className="muted">empty dictionary</div>
      ) : (
        <div className="grid-scroll">
          <table>
            <thead><tr><th scope="col">key</th><th scope="col">value</th></tr></thead>
            <tbody>
              {entries.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{fmt(v)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}
