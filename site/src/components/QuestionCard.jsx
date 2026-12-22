import { Link } from "react-router-dom";
import { load } from "../lib/storage.js";

export default function QuestionCard({ q }) {
  const learnt = load(`lesson:${q.id}:learnt`, false);
  return (
    <Link to={`/q/${q.id}`} className={`qcard glass ${learnt ? "learnt" : ""}`}>
      <div className="qtop">
        <span className="qnum">{q.number}</span>
        {q.site !== "handson" && (
          <span className={`level ${q.level}`}>{q.level === "easy" ? "Easy" : "Medium"}</span>
        )}
        {learnt && <span className="tick" aria-label="Learnt">✓ Learnt</span>}
        {q.types?.length > 0 && (
          <span className="qtypes" aria-label="Problem type">
            {q.types.map((t) => <span key={t} className={`typetag t-${t.replace(/\s/g, "").toLowerCase()}`}>{t}</span>)}
          </span>
        )}
      </div>
      <h3>{q.title}</h3>
      <div className="qmeta">
        <span>{q.topic}</span>
        <span className="mono">{q.time}</span>
      </div>
    </Link>
  );
}
