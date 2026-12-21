import { useState } from "react";
import GlassCard from "./GlassCard.jsx";
import CodeBlock from "./CodeBlock.jsx";
import Md from "../lib/md.jsx";
import useMedia from "../hooks/useMedia.js";

function OutBlock({ label, text }) {
  return (
    <div className="outblock">
      <span className="outlabel">{label}</span>
      <pre>{text}</pre>
    </div>
  );
}

// One function card: Python and Java side by side on a laptop, tabs on a phone, outputs below.
export default function ReviseCard({ card, revised, onToggle }) {
  const wide = useMedia("(min-width: 900px)");
  const [lang, setLang] = useState("python");
  const typed = card.outputs.filter((o) => o.label === "Typed input");
  const both = card.outputs.filter((o) => /\(both\)/.test(o.label));
  const own = (l) => card.outputs.filter((o) => o.label.toLowerCase().startsWith(l));

  return (
    <GlassCard as="article" className={`rcard ${revised ? "done" : ""}`}>
      <header className="rhead">
        <h3>
          {card.title} <span className="stars" role="img" aria-label={`${card.stars} of 3 stars`}>{"⭐".repeat(card.stars)}</span>
        </h3>
        <button className={`tickbtn ${revised ? "on" : ""}`} aria-pressed={revised} onClick={() => onToggle(card.id)}>
          <span className="box" aria-hidden="true">{revised ? "✓" : ""}</span>
          {revised ? "Revised" : "Mark as revised"}
        </button>
      </header>
      {card.desc.map((d, i) => <p key={i} className="rdesc"><Md text={d} /></p>)}

      {wide ? (
        <div className="rcols">
          {["python", "java"].map((l) => (
            <div key={l} className="rcol">
              <CodeBlock code={{ [l]: card[l] }} lineNumbers={false} label={`${l} code`} />
              {own(l).map((o) => <OutBlock key={o.label} label={o.label} text={o.code} />)}
            </div>
          ))}
        </div>
      ) : (
        <>
          <CodeBlock code={{ python: card.python, java: card.java }} tab={lang} onTab={setLang} lineNumbers={false} label="Language" />
          {own(lang).map((o) => <OutBlock key={o.label} label={o.label} text={o.code} />)}
        </>
      )}
      {typed.map((o) => <OutBlock key={o.label} label={o.label} text={o.code} />)}
      {both.map((o) => <OutBlock key={o.label} label={o.label} text={o.code} />)}
      {card.note.length > 0 && <p className="rnote"><Md text={card.note.join(" ")} /></p>}
    </GlassCard>
  );
}
