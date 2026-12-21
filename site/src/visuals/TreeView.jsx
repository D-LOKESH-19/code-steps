import { fmt } from "../lib/format.js";

const DX = 42, DY = 54, R = 17, PAD = 22;

// Level-order list (null = no child) -> nodes with x and y, like building the tree in tracer.py.
function layout(list) {
  if (!list.length || list[0] === null) return [];
  const nodes = [{ val: list[0], depth: 0, kids: [null, null] }];
  const queue = [nodes[0]];
  let i = 1;
  while (queue.length && i < list.length) {
    const n = queue.shift();
    for (let s = 0; s < 2 && i < list.length; s++, i++) {
      if (list[i] !== null) {
        const c = { val: list[i], depth: n.depth + 1, kids: [null, null] };
        n.kids[s] = c;
        nodes.push(c);
        queue.push(c);
      }
    }
  }
  let x = 0;
  const walk = (n) => {
    if (!n) return;
    walk(n.kids[0]);
    n.x = x++;
    walk(n.kids[1]);
  };
  walk(nodes[0]);
  return nodes;
}

export default function TreeView({ name, values, flash }) {
  const nodes = layout(values);
  if (!nodes.length) {
    return <figure className="treeview"><figcaption>{name}</figcaption><div className="muted">empty tree</div></figure>;
  }
  const width = nodes.reduce((m, n) => Math.max(m, n.x), 0) * DX + PAD * 2;
  const height = nodes.reduce((m, n) => Math.max(m, n.depth), 0) * DY + PAD * 2;
  const px = (n) => PAD + n.x * DX;
  const py = (n) => PAD + n.depth * DY;
  return (
    <figure className={`treeview ${flash ? "flash" : ""}`}>
      <figcaption>{name}</figcaption>
      <div className="tree-scroll">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Tree ${name}: ${fmt(values)}`}>
          {nodes.map((n) => n.kids.map((k, s) => k && <line key={`${n.x}-${s}`} x1={px(n)} y1={py(n)} x2={px(k)} y2={py(k)} className="tedge" />))}
          {nodes.map((n, i) => (
            <g key={i} className="tnode" style={{ animationDelay: `${i * 40}ms` }}>
              <circle cx={px(n)} cy={py(n)} r={R} />
              <text x={px(n)} y={py(n)} textAnchor="middle" dominantBaseline="central">{fmt(n.val)}</text>
            </g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
