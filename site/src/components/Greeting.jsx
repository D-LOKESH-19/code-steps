import { useState } from "react";
import { Link } from "react-router-dom";
import GlassCard from "./GlassCard.jsx";
import RevisePromo from "./RevisePromo.jsx";
import useName from "../hooks/useName.js";

// Top of the home page. Asks for a name once, then says hello.
export default function Greeting({ lastQ }) {
  const [name, setName] = useName();
  const [typed, setTyped] = useState("");
  const [editing, setEditing] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!typed.trim()) return;
    setName(typed);
    setTyped("");
    setEditing(false);
  };

  if (!name || editing) {
    return (
      <header className="hero">
        <div className="hero-main">
        <h1>Welcome! Let us get to know you</h1>
        <GlassCard className="namecard">
          <form onSubmit={submit}>
            <label htmlFor="user-name">What is your name?</label>
            <div className="namerow">
              <input id="user-name" type="text" maxLength={30} autoComplete="given-name" value={typed} placeholder="e.g. Loki" onChange={(e) => setTyped(e.target.value)} />
              <button type="submit" className="btn primary" disabled={!typed.trim()}>Start learning</button>
              {editing && <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>}
            </div>
            <p className="muted small">Your name stays only in this browser. We do not send it anywhere.</p>
          </form>
        </GlassCard>
        </div>
        <RevisePromo />
      </header>
    );
  }

  return (
    <header className="hero">
      <div className="hero-main">
      <h1>Hey, <span className="username">{name}</span>! <span className="wave" aria-hidden="true">👋</span></h1>
      <p className="lead">Today, what are we going to learn?</p>
      <div className="hero-actions">
        {lastQ && <Link className="btn primary" to={`/q/${lastQ.id}`}>Continue: {lastQ.title} →</Link>}
        <button className="linkbtn" onClick={() => { setTyped(name); setEditing(true); }}>Not {name}? Change name</button>
      </div>
      </div>
      <RevisePromo />
    </header>
  );
}
