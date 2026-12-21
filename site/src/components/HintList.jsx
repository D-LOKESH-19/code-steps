import GlassCard from "./GlassCard.jsx";
import Md from "../lib/md.jsx";

const ROWS = [
  ["use_when", "Use it when"],
  ["clue_words", "Clue words"],
  ["avoid_when", "Do not use it when"],
  ["common_mistake", "Common mistake"],
  ["remember", "Remember"],
];

export default function HintList({ hints }) {
  return (
    <div className="hints">
      {ROWS.map(([key, title]) => (
        <GlassCard as="article" key={key} className={`hint hint-${key}`}>
          <h3>{title}</h3>
          <p><Md text={hints[key]} /></p>
        </GlassCard>
      ))}
    </div>
  );
}
