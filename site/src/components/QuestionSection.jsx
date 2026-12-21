import QuestionCard from "./QuestionCard.jsx";
import GlassCard from "./GlassCard.jsx";

export const SITES = {
  hackerrank: { name: "HackerRank", blurb: "Practice problems in the HackerRank style." },
  leetcode: { name: "LeetCode", blurb: "Interview-style problems from LeetCode." },
};

// One site's questions as cards. Easy and Medium are grouped under small headings.
export default function QuestionSection({ site, questions, total, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="qsection" id={site} aria-labelledby={`h-${site}`}>
      <div className="qsec-head">
        <H id={`h-${site}`}>{SITES[site].name}</H>
        <span className="count">{questions.length === total ? `${total} questions` : `${questions.length} of ${total} questions`}</span>
      </div>
      {questions.length === 0 ? (
        <GlassCard className="note">No questions match. Try another word, or clear the filters.</GlassCard>
      ) : (
        ["easy", "medium"].map((lv) => {
          const list = questions.filter((q) => q.level === lv);
          return list.length === 0 ? null : (
            <div key={lv} className="level-group">
              <h3 className="level-title">{lv === "easy" ? "Easy" : "Medium"}</h3>
              <div className="qgrid">{list.map((q) => <QuestionCard key={q.id} q={q} />)}</div>
            </div>
          );
        })
      )}
    </section>
  );
}
