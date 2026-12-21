import GlassCard from "./GlassCard.jsx";
import Md from "../lib/md.jsx";

// The "Do not confuse these first" table (Python and Java side by side).
export default function ConfuseTable({ table }) {
  return (
    <GlassCard className="confuse">
      <h2>{table.name}</h2>
      <div className="confuse-scroll">
        <table>
          <thead>
            <tr>{table.header.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row"><Md text={r[0]} /></th>
                {r.slice(1).map((c, i) => <td key={i}><Md text={c} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
