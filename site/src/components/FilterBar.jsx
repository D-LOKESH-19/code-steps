// Order of the type buttons.
export const ORDER = ["Array", "String", "Linked List", "Stack", "Queue", "Tree", "Graph", "Heap", "Dictionary", "Set", "Grid", "DP Table", "Numbers"];

// Search box, Easy / Medium buttons, and (optionally) a topic list.
export default function FilterBar({ search, onSearch, level, onLevel, topics, topic, onTopic, groups, group, onGroup, types, type = "all", onType }) {
  return (
    <div className="filterbar glass" role="search">
      <div className="searchbox">
        <label htmlFor="q-search" className="sr">Search questions</label>
        <input id="q-search" type="search" value={search} placeholder="Search by name or topic, e.g. tree" onChange={(e) => onSearch(e.target.value)} autoComplete="off" />
      </div>
      {!groups && (
      <div className="seg" role="group" aria-label="Level">
        {[["all", "All"], ["easy", "Easy"], ["medium", "Medium"]].map(([v, label]) => (
          <button key={v} className={`segbtn ${level === v ? "on" : ""}`} aria-pressed={level === v} onClick={() => onLevel(v)}>{label}</button>
        ))}
      </div>
      )}
      {groups && (
        <div className="topicbox">
          <label htmlFor="q-group" className="sr">Group</label>
          <select id="q-group" value={group} onChange={(e) => onGroup(e.target.value)}>
            <option value="all">All groups</option>
            {groups.map((g) => <option key={g.key} value={g.key}>{g.title}</option>)}
          </select>
        </div>
      )}
      {types && (
        <div className="typechips" role="group" aria-label="Problem type">
          {["all", ...types].map((t) => (
            <button key={t} className={`typechip ${type === t ? "on" : ""}`} aria-pressed={type === t} onClick={() => onType(t)}>{t === "all" ? "All types" : t}</button>
          ))}
        </div>
      )}
      {topics && (
        <div className="topicbox">
          <label htmlFor="q-topic" className="sr">Topic</label>
          <select id="q-topic" value={topic} onChange={(e) => onTopic(e.target.value)}>
            <option value="all">All topics</option>
            {topics.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      )}
    </div>
  );
}

// Same rules for every page that lists questions.
export function matches(q, { search, level = "all", topic = "all", group = "all", type = "all" }) {
  if (type !== "all" && !(q.types || []).includes(type)) return false;
  if (level !== "all" && q.level !== level) return false;
  if (group !== "all" && q.group !== group) return false;
  if (topic !== "all" && q.topic !== topic) return false;
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${q.title} ${q.topic} ${q.level} ${q.number} ${q.sheet_no ?? ""} ${(q.types || []).join(" ")}`.toLowerCase();
  return words.every((w) => text.includes(w));
}
