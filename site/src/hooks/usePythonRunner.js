import { useCallback, useEffect, useRef, useState } from "react";

const TIME_LIMIT = 5000;

// Runs the student's input with runner/worker.js (Pyodide). The worker starts only when init() is called.
export default function usePythonRunner() {
  const [status, setStatus] = useState("idle"); // idle | loading | ready | failed
  const worker = useRef(null);
  const ready = useRef(null); // { promise, resolve, reject }
  const pending = useRef(new Map());
  const nextId = useRef(1);

  const spawn = useCallback(() => {
    let resolve, reject;
    const promise = new Promise((res, rej) => ((resolve = res), (reject = rej)));
    promise.catch(() => {});
    ready.current = { promise, resolve, reject };
    setStatus("loading");
    const w = new Worker(new URL(`${import.meta.env.BASE_URL}runner/worker.js`, document.baseURI), { type: "module" });
    w.onmessage = ({ data }) => {
      if (data.ready) {
        setStatus("ready");
        resolve();
      } else if (data.id && pending.current.has(data.id)) {
        const p = pending.current.get(data.id);
        pending.current.delete(data.id);
        clearTimeout(p.timer);
        data.error ? p.reject({ message: data.error }) : p.resolve(data.result);
      } else if (data.error) {
        setStatus("failed");
        reject({ message: data.error });
      }
    };
    w.onerror = () => {
      setStatus("failed");
      reject({ message: "worker failed" });
    };
    worker.current = w;
  }, []);

  const init = useCallback(() => {
    if (!worker.current) spawn();
  }, [spawn]);

  const run = useCallback(
    async (runSpec, typed) => {
      init();
      await ready.current.promise;
      return new Promise((resolve, reject) => {
        const id = nextId.current++;
        const timer = setTimeout(() => {
          // Too slow: stop this worker and start a fresh one for next time.
          pending.current.delete(id);
          worker.current?.terminate();
          worker.current = null;
          spawn();
          reject({ timeout: true });
        }, TIME_LIMIT);
        pending.current.set(id, { resolve, reject, timer });
        worker.current.postMessage({ id, run: runSpec, typed });
      });
    },
    [init, spawn]
  );

  useEffect(
    () => () => {
      worker.current?.terminate();
      worker.current = null;
    },
    []
  );

  return { status, init, run };
}
