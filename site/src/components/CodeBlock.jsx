import { useEffect, useRef, useState } from "react";
import { tokenizeLine } from "../lib/highlight.js";

const LABEL = { python: "Python", java: "Java" };
const LINE_H = 22;

// Code with Python / Java tabs, colours, an optional glowing line, and a copy button.
// code: { python, java } (either may be missing). highlight: { python: lineNo, java: lineNo }.
export default function CodeBlock({ code, highlight, tab, onTab, lineNumbers = true, copy = true, maxHeight, label }) {
  const langs = ["python", "java"].filter((l) => code[l]);
  const [own, setOwn] = useState(langs[0]);
  const active = langs.includes(tab) ? tab : own;
  const setTab = onTab || setOwn;
  const [copied, setCopied] = useState(false);
  const box = useRef(null);
  const line = highlight?.[active] ?? null;
  const lines = code[active].split("\n");

  // Keep the glowing line visible inside the code box (the page itself never scrolls).
  useEffect(() => {
    const el = box.current;
    if (!el || !line) return;
    const top = (line - 1) * LINE_H + 8;
    if (top < el.scrollTop + LINE_H || top + LINE_H > el.scrollTop + el.clientHeight - LINE_H) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ top: Math.max(0, top - el.clientHeight / 2), behavior: smooth ? "smooth" : "auto" });
    }
  }, [line, active]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code[active]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard not allowed: ignore */
    }
  };

  return (
    <div className="codeblock">
      <div className="code-head">
        <div className="tabs" role="tablist" aria-label={label || "Language"}>
          {langs.map((l) => (
            <button key={l} role="tab" aria-selected={l === active} className={`tab ${l === active ? "on" : ""}`} onClick={() => setTab(l)}>
              {LABEL[l]}
            </button>
          ))}
        </div>
        {copy && (
          <button className="copy" onClick={onCopy} aria-live="polite">
            {copied ? "Copied!" : "Copy"}
          </button>
        )}
      </div>
      <div className="code-scroll" ref={box} style={maxHeight ? { maxHeight } : undefined} tabIndex={0} aria-label={`${LABEL[active]} code`}>
        <div className="code-inner">
          {line && <span className="line-glow" style={{ transform: `translateY(${(line - 1) * LINE_H}px)` }} />}
          {lines.map((text, i) => (
            <div key={i} className={`cl ${line === i + 1 ? "on" : ""}`}>
              {lineNumbers && <span className="ln">{i + 1}</span>}
              <span className="lt">
                {tokenizeLine(text, active).map((t, k) => (t.cls ? <span key={k} className={t.cls}>{t.text}</span> : t.text))}
                {text === "" && " "}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
