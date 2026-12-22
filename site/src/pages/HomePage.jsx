import { useState } from "react";
import { Link } from "react-router-dom";
import useIndex from "../hooks/useIndex.js";
import FilterBar, { matches, ORDER } from "../components/FilterBar.jsx";
import QuestionSection, { SITES } from "../components/QuestionSection.jsx";
import GlassCard from "../components/GlassCard.jsx";
import Greeting from "../components/Greeting.jsx";
import PracticeNote from "../components/PracticeNote.jsx";
import { load } from "../lib/storage.js";

// HackerRank and LeetCode are listed on this page. Hands-on has its own page (groups, not Easy / Medium), so it only gets a card.
const LISTED = ["hackerrank", "leetcode"];

export default function HomePage() {
  const { status, questions } = useIndex();
  const hands = useIndex("handson.json");
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");
  const [type, setType] = useState("all");
  const last = load("lesson:last", null);
  const lastQ = [...questions, ...hands.questions].find((q) => q.id === last);

  return (
    <main className="page" tabIndex={-1}>
      <Greeting lastQ={lastQ} />
      <PracticeNote />

      {status === "loading" && <GlassCard className="skeleton" aria-busy="true"><span className="sk w60" /><span className="sk" /><span className="sk w80" /></GlassCard>}
      {status === "error" && <GlassCard className="note"><h2>We could not load the questions</h2><p>Check your internet and reload the page.</p></GlassCard>}

      {status === "ready" && (
        <>
          <div className="sitecards">
            {Object.entries(SITES).map(([site, info]) => {
              const isHands = site === "handson";
              if (isHands && hands.status !== "ready") return null;
              const all = isHands ? hands.questions : questions.filter((q) => q.site === site);
              return (
                <Link key={site} to={`/${site}`} className="sitecard glass">
                  <h2>{info.name}</h2>
                  <p>{info.blurb}</p>
                  <p className="sitecount">
                    {isHands ? (
                      <><strong>{all.length}</strong> lessons · {hands.groups.length} groups</>
                    ) : (
                      <><strong>{all.length}</strong> questions · {all.filter((q) => q.level === "easy").length} easy · {all.filter((q) => q.level === "medium").length} medium</>
                    )}
                  </p>
                  <span className="open">Open {info.name} →</span>
                </Link>
              );
            })}
          </div>

          <FilterBar search={search} onSearch={setSearch} level={level} onLevel={setLevel} types={ORDER.filter((t) => questions.some((q) => q.types?.includes(t)))} type={type} onType={setType} />
          <p className="sr" role="status">{questions.filter((q) => matches(q, { search, level, type })).length} questions shown</p>

          {LISTED.map((site) => (
            <QuestionSection
              key={site}
              site={site}
              total={questions.filter((q) => q.site === site).length}
              questions={questions.filter((q) => q.site === site && matches(q, { search, level, type }))}
            />
          ))}
        </>
      )}
    </main>
  );
}
