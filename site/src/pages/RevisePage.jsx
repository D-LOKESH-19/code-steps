import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GlassCard from "../components/GlassCard.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import ConfuseTable from "../components/ConfuseTable.jsx";
import ReviseCard from "../components/ReviseCard.jsx";
import Md from "../lib/md.jsx";
import { parseRevise, cardMatches } from "../lib/reviseParser.js";
import useRevised from "../hooks/useRevised.js";
import raw from "../content/builtin_functions.md?raw";

const data = parseRevise(raw);
const ALL_CARDS = data.tabs.flatMap((t) => t.cards);
const CONFUSE = "confuse";
const SETUP = "setup";

export default function RevisePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [done, toggle] = useRevised();
  const [tab, setTab] = useState(CONFUSE);
  const [query, setQuery] = useState("");
  const [stars, setStars] = useState(0); // 0 = all

  const searching = query.trim() !== "";
  const keep = (c) => (stars === 0 || c.stars === stars) && cardMatches(c, query);
  const results = useMemo(
    () => data.tabs.map((t) => ({ ...t, cards: t.cards.filter(keep) })).filter((t) => t.cards.length),
    [query, stars] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const total = results.reduce((n, t) => n + t.cards.length, 0);
  const doneCount = ALL_CARDS.filter((c) => done.has(c.id)).length;

  // Back goes to the page the student came from. A page opened directly goes to home.
  const back = () => (location.key !== "default" ? navigate(-1) : navigate("/"));
  const pick = (id) => {
    setQuery("");
    setTab(id);
  };
  const current = data.tabs.find((t) => t.name === tab);

  const renderCards = (cards) => (
    <div className="rlist">
      {cards.map((c) => <ReviseCard key={c.id} card={c} revised={done.has(c.id)} onToggle={toggle} />)}
    </div>
  );

  return (
    <main className="page" tabIndex={-1}>
      <button className="btn" onClick={back}>← Back</button>
      <header className="revise-head">
        <h1>{data.title}</h1>
        <p className="lead"><Md text={data.description} /></p>
        <p className="muted small">{data.legend}</p>
        <div className="progress" role="status">
          <div className="progress-top"><strong>{doneCount} of {ALL_CARDS.length}</strong> revised</div>
          <div className="progress-bar"><span style={{ width: `${(doneCount / ALL_CARDS.length) * 100}%` }} /></div>
        </div>
      </header>

      <div className="filterbar glass" role="search">
        <div className="searchbox">
          <label htmlFor="r-search" className="sr">Search all tabs</label>
          <input id="r-search" type="search" value={query} placeholder="Search all tabs: name, description or code" onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
        </div>
        <div className="seg" role="group" aria-label="Filter by stars">
          {[[0, "All"], [3, "⭐⭐⭐"], [2, "⭐⭐"], [1, "⭐"]].map(([v, label]) => (
            <button key={v} className={`segbtn ${stars === v ? "on" : ""}`} aria-pressed={stars === v} onClick={() => setStars(v)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="tabbar" role="tablist" aria-label="Topics">
        <button role="tab" aria-selected={!searching && tab === CONFUSE} className={`rtab warn ${!searching && tab === CONFUSE ? "on" : ""}`} onClick={() => pick(CONFUSE)}>⚠ {data.confuse.name}</button>
        {data.tabs.map((t) => {
          const n = t.cards.filter((c) => done.has(c.id)).length;
          const on = !searching && tab === t.name;
          return (
            <button key={t.name} role="tab" aria-selected={on} className={`rtab ${on ? "on" : ""}`} onClick={() => pick(t.name)}>
              {t.name} <span className="tabcount">{n}/{t.cards.length}</span>
            </button>
          );
        })}
        <button role="tab" aria-selected={!searching && tab === SETUP} className={`rtab ${!searching && tab === SETUP ? "on" : ""}`} onClick={() => pick(SETUP)}>{data.javaSetup.name}</button>
      </div>

      <div className="section" key={searching ? "search" : tab + stars}>
        {searching ? (
          <>
            <p className="muted" role="status">{total === 0 ? "No cards match. Try another word." : `${total} ${total === 1 ? "card" : "cards"} found in all tabs`}</p>
            {results.map((t) => (
              <section key={t.name} className="rgroup">
                <h2>{t.name} <span className="count">{t.cards.length}</span></h2>
                {renderCards(t.cards)}
              </section>
            ))}
          </>
        ) : tab === CONFUSE ? (
          <ConfuseTable table={data.confuse} />
        ) : tab === SETUP ? (
          <GlassCard className="prose">
            <h2>{data.javaSetup.name}</h2>
            {data.javaSetup.text.map((t, i) => <p key={i}><Md text={t} /></p>)}
            <CodeBlock code={{ java: data.javaSetup.code }} lineNumbers={false} label="Java setup" />
          </GlassCard>
        ) : current && (() => {
          const cards = current.cards.filter(keep);
          return cards.length ? renderCards(cards) : <GlassCard className="note">No cards in this tab for this star filter.</GlassCard>;
        })()}
      </div>
    </main>
  );
}
