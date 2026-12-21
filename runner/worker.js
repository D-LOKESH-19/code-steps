// Web Worker: runs Python away from the page so the screen never freezes.
// Page sends {id, run, typed}; worker answers {id, result} or {id, error}.
// Start it as a module worker: new Worker("runner/worker.js", { type: "module" })
const BASE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
const ready = (async () => {
  const { loadPyodide } = await import(BASE + "pyodide.mjs");
  const py = await loadPyodide({ indexURL: BASE });
  const code = await (await fetch("tracer.py")).text();   // keep tracer.py next to this file
  py.runPython(code);
  return py.globals.get("run_json");
})();
ready.then(() => postMessage({ ready: true }), e => postMessage({ error: String(e) }));

onmessage = async ({ data }) => {
  try {
    const runJson = await ready;
    const out = runJson(JSON.stringify(data.run), JSON.stringify(data.typed));
    postMessage({ id: data.id, result: JSON.parse(out) });
  } catch (e) {
    postMessage({ id: data.id, error: String(e) });
  }
};
