import { useState } from "react";
import GlassCard from "./GlassCard.jsx";

const clean = (s) => String(s).replace(/\s+/g, "");
// A list, a tree or a grid may be empty (an empty list is a real input). Only a single number or word must be filled.
const MAY_BE_EMPTY = new Set(["int[]", "str[]", "int[][]", "list", "tree"]);

// Boxes for the student's own input. The page decides what to do with a good result.
export default function InputPanel({ run, runner, custom, onResult, onReset }) {
  const [typed, setTyped] = useState(() => Object.fromEntries(run.inputs.map((f) => [f.name, ""])));
  const [guess, setGuess] = useState("");
  const [error, setError] = useState(null); // { field, text }
  const [busy, setBusy] = useState(false);

  const change = (name, value) => {
    setTyped((t) => ({ ...t, [name]: value }));
    if (error?.field === name) setError(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    const empty = run.inputs.find((f) => !MAY_BE_EMPTY.has(f.type) && !typed[f.name].trim());
    if (empty) return setError({ field: empty.name, text: `Please fill the box "${empty.name}". Example: ${empty.example}` });
    setBusy(true);
    try {
      const res = await runner.run(run, typed);
      if (res.ok) onResult(res, guess);
      else setError({ field: res.field, text: res.error });
    } catch (err) {
      setError({
        field: null,
        text: err?.timeout
          ? "This took more than 5 seconds, so we stopped it. Please try a smaller input."
          : "Python could not start. Check your internet connection and try again.",
      });
    } finally {
      setBusy(false);
    }
  };

  const useExample = () => {
    setTyped(Object.fromEntries(run.inputs.map((f) => [f.name, f.example])));
    setError(null);
  };
  const reset = () => {
    setError(null);
    setGuess("");
    onReset();
  };

  const status =
    runner.status === "loading" ? "Getting Python ready..." : runner.status === "failed" ? "Python could not load. Check your internet and reload the page." : null;
  const generalError = error && !error.field ? error.text : null;

  return (
    <GlassCard className="inputpanel">
      <h3>Try your own input</h3>
      <form onSubmit={submit} noValidate>
        <div className="fields">
          {run.inputs.map((f) => {
            const bad = error?.field === f.name;
            return (
              <div key={f.name} className="field">
                <label htmlFor={`in-${f.name}`}>
                  {f.name} <span className="muted">({f.type})</span>
                </label>
                <input
                  id={`in-${f.name}`}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  spellCheck="false"
                  value={typed[f.name]}
                  placeholder={f.placeholder}
                  onFocus={runner.init}
                  onChange={(e) => change(f.name, e.target.value)}
                  aria-invalid={bad}
                  aria-describedby={bad ? `err-${f.name}` : undefined}
                />
                {bad && (
                  <p id={`err-${f.name}`} className="err" role="alert">
                    {error.text}
                  </p>
                )}
              </div>
            );
          })}
          <div className="field">
            <label htmlFor="in-guess">Guess the answer first <span className="muted">(optional)</span></label>
            <input id="in-guess" type="text" autoComplete="off" value={guess} placeholder="What do you think the answer is?" onFocus={runner.init} onChange={(e) => setGuess(e.target.value)} />
          </div>
        </div>
        <p className="rule"><strong>Rule: </strong>{run.rule}</p>
        {run.inputs.some((f) => MAY_BE_EMPTY.has(f.type)) && <p className="muted small">Leave a list box empty to try an empty list.</p>}
        {generalError && <p className="err" role="alert">{generalError}</p>}
        {status && <p className={runner.status === "failed" ? "err" : "loading-note"} role="status">{status}</p>}
        <div className="row-btns">
          <button type="submit" className="btn primary" disabled={busy || runner.status === "failed"}>
            {busy ? "Running..." : "Run my input"}
          </button>
          <button type="button" className="btn" onClick={useExample}>Use example</button>
          <button type="button" className="btn" onClick={reset} disabled={!custom && !guess}>Reset</button>
        </div>
      </form>
      {custom && (
        <div className="result" role="status">
          <div>Your answer: <strong className="mono">{custom.output ?? "not finished"}</strong></div>
          {custom.guess.trim() !== "" && custom.output != null && (
            <div className={clean(custom.guess) === clean(custom.output) ? "good" : "oops"}>
              You guessed <span className="mono">{custom.guess}</span>.{" "}
              {clean(custom.guess) === clean(custom.output) ? "Correct! Well done." : "Not this time. Play the steps to see why."}
            </div>
          )}
        </div>
      )}
    </GlassCard>
  );
}
