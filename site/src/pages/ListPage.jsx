import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import useIndex from "../hooks/useIndex.js";
import FilterBar, { matches } from "../components/FilterBar.jsx";
import QuestionSection, { SITES } from "../components/QuestionSection.jsx";
import GlassCard from "../components/GlassCard.jsx";

// All questions of one site, with an extra topic filter.
export default function ListPage() {
  const { site } = useParams();
  const { status, questions } = useIndex();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [topic, setTopic] = useState("all");
  const mine = useMemo(() => questions.filter((q) => q.site === site), [questions, site]);
  const topics = useMemo(() => [...new Set(mine.map((q) => q.topic))].sort(), [mine]);

  if (!SITES[site]) return <Navigate to="/" replace />;
  return (
    <main className="page" tabIndex={-1}>
      <Link to="/" className="back">← All questions</Link>
      {status === "loading" && <GlassCard className="skeleton" aria-busy="true"><span className="sk w60" /><span className="sk" /></GlassCard>}
      {status === "error" && <GlassCard className="note"><h2>We could not load the questions</h2><p>Check your internet and reload the page.</p></GlassCard>}
      {status === "ready" && (
        <>
          <FilterBar search={search} onSearch={setSearch} level={level} onLevel={setLevel} topics={topics} topic={topic} onTopic={setTopic} />
          <QuestionSection site={site} headingLevel={1} total={mine.length} questions={mine.filter((q) => matches(q, { search, level, topic }))} />
        </>
      )}
    </main>
  );
}
