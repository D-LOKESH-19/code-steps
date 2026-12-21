import { useState } from "react";
import Player from "./Player.jsx";
import InputPanel from "./InputPanel.jsx";
import usePythonRunner from "../hooks/usePythonRunner.js";
import { fmt } from "../lib/format.js";
import { kindOf } from "../visuals/VarsView.jsx";

// Step 7 of the lesson. Loaded only when the student opens it.
export default function AnimationSection({ q }) {
  const runner = usePythonRunner();
  const [custom, setCustom] = useState(null); // { steps, output, complete, guess }
  const recorded = Object.entries(q.trace.input).map(([k, v]) => `${k} = ${fmt(v)}`).join(", ");

  return (
    <div className="animation">
      <Player
        steps={custom ? custom.steps : q.trace.steps}
        code={q.code}
        output={custom ? custom.output : q.trace.output}
        complete={custom ? custom.complete : q.trace.complete}
        kind={kindOf(q.data_structure)}
        sourceLabel={custom ? "Showing your input." : `Showing the example: ${recorded}`}
      />
      <InputPanel run={q.run} runner={runner} custom={custom} onResult={(res, guess) => setCustom({ steps: res.steps, output: res.output, complete: res.complete, guess })} onReset={() => setCustom(null)} />
    </div>
  );
}
