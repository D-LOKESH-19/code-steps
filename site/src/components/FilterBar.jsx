// Search box, Easy / Medium buttons, and (optionally) a topic list.
export default function FilterBar({ search, onSearch, level, onLevel, topics, topic, onTopic }) {
  return (
    <div className="filterbar glass" role="search">
      <div className="searchbox">
        <label htmlFor="q-search" className="sr">Search questions</label>
        <input id="q-search" type="search" value={search} placeholder="Search by name or topic, e.g. tree" onChange={(e) => onSearch(e.target.value)} autoComplete="off" />
      </div>
      <div className="seg" role="group" aria-label="Level">
        {[["all", "All"], ["easy", "Easy"], ["medium", "Medium"]].map(([v, label]) => (
          <button key={v} className={`segbtn ${level === v ? "on" : ""}`} aria-pressed={level === v} onClick={() => onLevel(v)}>{label}</button>
        ))}
      </div>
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
export function matches(q, { search, level, topic = "all" }) {
  if (level !== "all" && q.level !== level) return false;
  if (topic !== "all" && q.topic !== topic) return false;
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const text = `${q.title} ${q.topic} ${q.level} ${q.number}`.toLowerCase();
  return words.every((w) => text.includes(w));
}
