import { lazy, Suspense, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useQuestion from "../hooks/useQuestion.js";
import GlassCard from "../components/GlassCard.jsx";
import ToolCard from "../components/ToolCard.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import CaseCard from "../components/CaseCard.jsx";
import HintList from "../components/HintList.jsx";
import Chip from "../components/Chip.jsx";
import PracticeNote from "../components/PracticeNote.jsx";
import { StepBar, StepNav } from "../components/LessonStepper.jsx";
import Md from "../lib/md.jsx";
import { load, save } from "../lib/storage.js";
import useIndex from "../hooks/useIndex.js";
import { SITES } from "../components/QuestionSection.jsx";
import { Link } from "react-router-dom";

// The player and the Python runner are heavy, so they load only when step 7 opens.
const AnimationSection = lazy(() => import("../components/AnimationSection.jsx"));

const SECTIONS = [
  { key: "tools", label: "Tools" },
  { key: "question", label: "Question" },
  { key: "type", label: "Type" },
  { key: "story", label: "Real-life example" },
  { key: "idea", label: "Idea" },
  { key: "code", label: "Code" },
  { key: "animation", label: "Animation" },
  { key: "cases", label: "Best / Average / Worst" },
  { key: "hints", label: "Hints" },
];

export default function LessonPage() {
  const { id } = useParams();
  const { status, data: q } = useQuestion(id);
  const [index, setIndex] = useState(0);
  const [learnt, setLearnt] = useState(false);
  const { questions, groups } = useIndex(q?.site === "handson" ? "handson.json" : "index.json");

  useEffect(() => {
    setIndex(Math.min(load(`lesson:${id}:step`, 0), SECTIONS.length - 1));
    setLearnt(load(`lesson:${id}:learnt`, false));
    save("lesson:last", id);
  }, [id]);

  const go = (i) => {
    setIndex(i);
    save(`lesson:${id}:step`, i);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const toggleLearnt = () => {
    setLearnt(!learnt);
    save(`lesson:${id}:learnt`, !learnt);
  };

  if (status === "loading") return <main className="page" tabIndex={-1}><GlassCard className="skeleton" aria-busy="true"><span className="sk w60" /><span className="sk" /><span className="sk w80" /></GlassCard></main>;
  if (status === "error")
    return (
      <main className="page" tabIndex={-1}>
        <GlassCard className="note">
          <h1>We could not open this lesson</h1>
          <p>Check the address, or your internet, and try again.</p>
        </GlassCard>
      </main>
    );

  const section = SECTIONS[index];
  // Hands-on has a group (and the sheet number) where the others have Easy / Medium.
  const crumb = q.site === "handson"
    ? `${SITES.handson.name} · ${groups.find((g) => g.key === q.group)?.title ?? q.group} · No. ${q.number}`
    : `${SITES[q.site]?.name} · ${q.level === "easy" ? "Easy" : "Medium"} · No. ${q.number}`;
  // Previous / next question inside the same site (the list is already in order).
  const same = questions.filter((x) => x.site === q.site);
  const at = same.findIndex((x) => x.id === q.id);
  const prevQ = at > 0 ? same[at - 1] : null;
  const nextQ = at >= 0 && at < same.length - 1 ? same[at + 1] : null;
  return (
    <main className="page" tabIndex={-1}>
      <Link to={`/${q.site}`} className="back">← All {SITES[q.site]?.name} {q.site === "handson" ? "lessons" : "questions"}</Link>
      <header className="lesson-head">
        <p className="crumb">{crumb}</p>
        <h1>{q.title}</h1>
      </header>

      <PracticeNote assumed={q.assumed} />

      <div className="lesson-layout">
      <aside className="lesson-side">
        <StepBar sections={SECTIONS} index={index} onIndex={go} />
      </aside>

      <div className="lesson-main">
      <div className="section" key={section.key}>
        <h2>{index + 1}. {section.label}</h2>
        {section.key === "tools" && (
          <>
            <p className="muted">Small ideas you need before you read the code.</p>
            <div className="grid">{q.tools.map((t, i) => <ToolCard key={t.name} tool={t} number={i + 1} />)}</div>
          </>
        )}
        {section.key === "question" && <GlassCard className="prose"><p><Md text={q.question} /></p></GlassCard>}
        {section.key === "type" && (
          <GlassCard className="chips-card">
            <Chip label="Topic" value={q.topic} />
            <Chip label="Data structure" value={q.data_structure} />
            <Chip label="Method" value={q.method} />
            <Chip label="Time" value={q.time} />
            <Chip label="Space" value={q.space} />
          </GlassCard>
        )}
        {section.key === "story" && (
          <GlassCard className="prose">
            <p><Md text={q.story} /></p>
            <pre className="diagram" aria-label="Diagram">{q.diagram}</pre>
          </GlassCard>
        )}
        {section.key === "idea" && <GlassCard className="prose"><p><Md text={q.idea} /></p></GlassCard>}
        {section.key === "code" && <GlassCard className="codecard"><CodeBlock code={q.code} label="Solution language" /></GlassCard>}
        {section.key === "animation" && (
          <Suspense fallback={<GlassCard className="note" aria-busy="true">Loading the animation...</GlassCard>}>
            <AnimationSection key={q.id} q={q} />
          </Suspense>
        )}
        {section.key === "cases" && <div className="grid three">{q.cases.map((c) => <CaseCard key={c.name} item={c} />)}</div>}
        {section.key === "hints" && (
          <>
            <HintList hints={q.hints} />
            <button className={`btn learnt ${learnt ? "on" : ""}`} aria-pressed={learnt} onClick={toggleLearnt}>
              {learnt ? "✓ Marked as learnt" : "Mark as learnt"}
            </button>
          </>
        )}
      </div>

      <StepNav sections={SECTIONS} index={index} onIndex={go} />

      <nav className="qnav" aria-label="Other questions">
        {prevQ ? <Link className="btn" to={`/q/${prevQ.id}`}>← Previous question<small>{prevQ.title}</small></Link> : <span />}
        {nextQ ? <Link className="btn" to={`/q/${nextQ.id}`}>Next question →<small>{nextQ.title}</small></Link> : <span />}
      </nav>
      </div>
      </div>
    </main>
  );
}
