import QuestionCard from "./QuestionCard.jsx";
import GlassCard from "./GlassCard.jsx";

export const SITES = {
  hackerrank: { name: "HackerRank", blurb: "Practice problems in the HackerRank style." },
  leetcode: { name: "LeetCode", blurb: "Interview-style problems from LeetCode." },
  handson: { name: "Hands-on", blurb: "Lessons from the college skill sheet, in 7 groups." },
};

// One site's questions as cards. Easy and Medium are grouped under small headings.
// Hands-on has no easy / medium, so it is grouped by `groups` ([{key, title}] in order) instead.
export default function QuestionSection({ site, questions, total, headingLevel = 2, groups }) {
  const parts = groups
    ? groups.map((g) => ({ key: g.key, title: g.title, list: questions.filter((q) => q.group === g.key) }))
    : ["easy", "medium"].map((lv) => ({ key: lv, title: lv === "easy" ? "Easy" : "Medium", list: questions.filter((q) => q.level === lv) }));
  const H = `h${headingLevel}`;
  const word = site === "handson" ? "lessons" : "questions";
  return (
    <section className="qsection" id={site} aria-labelledby={`h-${site}`}>
      <div className="qsec-head">
        <H id={`h-${site}`}>{SITES[site].name}</H>
        <span className="count">{questions.length === total ? `${total} ${word}` : `${questions.length} of ${total} ${word}`}</span>
      </div>
      {questions.length === 0 ? (
        <GlassCard className="note">No questions match. Try another word, or clear the filters.</GlassCard>
      ) : (
        parts.map((part) =>
          part.list.length === 0 ? null : (
            <div key={part.key} className="level-group">
              <h3 className="level-title">{part.title}</h3>
              <div className="qgrid">{part.list.map((q) => <QuestionCard key={q.id} q={q} />)}</div>
            </div>
          )
        )
      )}
    </section>
  );
}
