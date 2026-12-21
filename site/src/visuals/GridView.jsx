import { fmt } from "../lib/format.js";

// A list of rows, drawn as a table with row and column numbers.
export default function GridView({ name, rows, flash }) {
  const cols = Math.max(0, ...rows.map((r) => r.length));
  return (
    <figure className={`gridview ${flash ? "flash" : ""}`}>
      <figcaption>{name}</figcaption>
      <div className="grid-scroll">
        <table>
          <thead>
            <tr><th aria-hidden="true" />{Array.from({ length: cols }, (_, c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <th scope="row">{i}</th>
                {Array.from({ length: cols }, (_, c) => <td key={c}>{c < r.length ? fmt(r[c]) : ""}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
