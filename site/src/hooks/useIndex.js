import { useEffect, useState } from "react";

let cache = null; // the list is small, so load it once

// Loads data/index.json (the list of all questions).
export default function useIndex() {
  const [state, setState] = useState(cache ? { status: "ready", questions: cache } : { status: "loading", questions: [] });
  useEffect(() => {
    if (cache) return;
    fetch(`${import.meta.env.BASE_URL}data/index.json`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((d) => {
        cache = d.questions;
        setState({ status: "ready", questions: cache });
      })
      .catch(() => setState({ status: "error", questions: [] }));
  }, []);
  return state;
}
