import { useMemo, useState } from "react";
import usePlayer from "../hooks/usePlayer.js";
import CodeBlock from "./CodeBlock.jsx";
import GlassCard from "./GlassCard.jsx";
import PlayerControls from "./PlayerControls.jsx";
import VarsView from "../visuals/VarsView.jsx";

// Replays steps: code on the left, a picture of the variables on the right.
export default function Player({ steps, code, output, complete = true, sourceLabel, kind }) {
  const player = usePlayer(steps);
  const [tab, setTab] = useState("python");
  const step = steps[player.index];

  // A step with java_line = null keeps the last Java line that was lit.
  const javaLine = useMemo(() => {
    for (let i = player.index; i >= 0; i--) if (steps[i].java_line != null) return steps[i].java_line;
    return null;
  }, [steps, player.index]);

  const onKey = (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key === "ArrowRight") (e.preventDefault(), player.next());
    else if (e.key === "ArrowLeft") (e.preventDefault(), player.prev());
    else if (e.key === "Home") (e.preventDefault(), player.restart());
  };

  if (!step) return <GlassCard className="note">There are no steps to show for this input.</GlassCard>;

  return (
    <div className="player" onKeyDown={onKey}>
      <p className="muted small">{sourceLabel}</p>
      <div className="player-grid">
        <GlassCard className="player-code">
          <CodeBlock code={code} tab={tab} onTab={setTab} highlight={{ python: step.py_line, java: javaLine }} copy={false} maxHeight="min(60vh, 420px)" label="Animation language" />
        </GlassCard>
        <GlassCard className="player-view" aria-live="polite">
          <div className="stepinfo" key={step.step}>
            <div className="stepmeta">
              <span className="pill">Step {player.index + 1} of {steps.length}</span>
              <span className="pill call">call: {step.function}</span>
            </div>
            <code className="stepcode">{step.code}</code>
            {step.explain && <p className="stepexplain">{step.explain}</p>}
          </div>
          <VarsView vars={step.vars} changed={step.changed} stepKey={step.step} kind={kind} />
          {player.atEnd && output != null && (
            <div className="answer">
              Answer: <strong className="mono">{output}</strong>
            </div>
          )}
          {player.atEnd && !complete && <div className="answer warn">This input is too big, so only the first {steps.length} steps are shown. Try a smaller input.</div>}
        </GlassCard>
      </div>
      <GlassCard className="player-controls">
        <PlayerControls player={player} total={steps.length} />
        <p className="muted small hint-keys">Tip: use the ← and → keys to move one step.</p>
      </GlassCard>
    </div>
  );
}
