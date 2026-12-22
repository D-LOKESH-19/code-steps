import { useEffect, useState } from "react";

const cache = {}; // each list is small, so it is loaded once per file

// Loads a list of questions: "index.json" (HackerRank and LeetCode) or "handson.json" (Hands-on, also has groups).
export default function useIndex(file = "index.json") {
  const read = (f) => (cache[f] ? { status: "ready", questions: cache[f].questions, groups: cache[f].groups } : { status: "loading", questions: [], groups: [] });
  const [state, setState] = useState(() => read(file));
  useEffect(() => {
    if (cache[file]) {
      setState(read(file));
      return undefined;
    }
    setState(read(file));
    let live = true;
    const get = (f) => fetch(`${import.meta.env.BASE_URL}data/${f}`).then((r) => {
      if (!r.ok) throw new Error("not found");
      return r.json();
    });
    Promise.all([get(file), get("types.json").catch(() => ({}))])
      .then(([d, types]) => {
        const questions = d.questions.map((q) => ({ ...q, types: types[q.id] || [] }));
        cache[file] = { questions, groups: d.groups || [] };
        if (live) setState(read(file));
      })
      .catch(() => live && setState({ status: "error", questions: [], groups: [] }));
    return () => {
      live = false;
    };
  }, [file]); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}
