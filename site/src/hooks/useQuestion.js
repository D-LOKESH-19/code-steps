import { useEffect, useState } from "react";

// Loads one lesson file only when it is opened.
export default function useQuestion(id) {
  const [state, setState] = useState({ status: "loading", data: null });
  useEffect(() => {
    const ctl = new AbortController();
    setState({ status: "loading", data: null });
    fetch(`${import.meta.env.BASE_URL}data/q/${id}.json`, { signal: ctl.signal })
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data) => setState({ status: "ready", data }))
      .catch((e) => e.name !== "AbortError" && setState({ status: "error", data: null }));
    return () => ctl.abort();
  }, [id]);
  return state;
}
