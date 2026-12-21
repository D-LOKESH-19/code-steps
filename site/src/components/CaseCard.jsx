import GlassCard from "./GlassCard.jsx";
import { fmt } from "../lib/format.js";
import Md from "../lib/md.jsx";

export default function CaseCard({ item }) {
  return (
    <GlassCard as="article" className={`casecard case-${item.name.toLowerCase()}`}>
      <h3>{item.name} case</h3>
      <dl>
        <dt>Input</dt>
        <dd>
          {Object.entries(item.input).map(([k, v]) => (
            <div key={k} className="mono">
              {k} = {fmt(v)}
            </div>
          ))}
        </dd>
        <dt>Output</dt>
        <dd className="mono">{item.output}</dd>
        <dt>Why</dt>
        <dd><Md text={item.why} /></dd>
        <dt>Time</dt>
        <dd className="mono">{item.time}</dd>
      </dl>
    </GlassCard>
  );
}
