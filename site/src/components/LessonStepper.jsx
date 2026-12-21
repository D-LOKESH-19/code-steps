// Progress bar for the lesson steps, plus Back / Next buttons.
import { useEffect, useRef } from "react";

export function StepBar({ sections, index, onIndex }) {
  const list = useRef(null);
  // The bar has no scrollbar, so slide the current step into view.
  useEffect(() => {
    const el = list.current?.children[index];
    const box = list.current;
    if (!el || !box) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: smooth ? "smooth" : "auto" });
  }, [index]);
  return (
    <nav className="stepbar" aria-label="Lesson steps">
      <div className="stepbar-fill" style={{ width: `${((index + 1) / sections.length) * 100}%` }} />
      <ol ref={list}>
        {sections.map((s, i) => (
          <li key={s.key}>
            <button className={`stepdot ${i === index ? "on" : ""} ${i < index ? "done" : ""}`} onClick={() => onIndex(i)} aria-label={`${i + 1}. ${s.label}`} aria-current={i === index ? "step" : undefined}>
              <span className="n">{i + 1}</span>
              <span className="t">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StepNav({ sections, index, onIndex }) {
  const prev = sections[index - 1];
  const next = sections[index + 1];
  return (
    <div className="stepnav">
      <button className="btn" disabled={!prev} onClick={() => onIndex(index - 1)}>
        ← {prev ? prev.label : "Back"}
      </button>
      <span className="stepcount">
        Step {index + 1} of {sections.length}
      </span>
      <button className="btn primary" disabled={!next} onClick={() => onIndex(index + 1)}>
        {next ? next.label : "Next"} →
      </button>
    </div>
  );
}
