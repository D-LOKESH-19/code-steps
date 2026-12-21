import { useEffect, useState } from "react";
import { load, save } from "../lib/storage.js";

// Free counter service (abacus). Change NAMESPACE only if you want to start again from zero.
const NAMESPACE = "coding-lessons-229a4797a98a";
const KEY = "visitors";
const API = "https://abacus.jasoncameron.dev";

// A browser is counted once per counter (saved in localStorage). Everyone else only reads the number.
// If the counter does not exist yet (nobody has visited), the first request creates it.
export default function useVisitorCount() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    const ctl = new AbortController();
    const flag = `visitor:counted:${NAMESPACE}`;
    const call = (action) =>
      fetch(`${API}/${action}/${NAMESPACE}/${KEY}`, { signal: ctl.signal }).then((r) => (r.ok ? r.json() : null));
    (async () => {
      let d = null;
      if (load(flag, false)) d = await call("get");
      if (!d) {
        d = await call("hit"); // first visit from this browser, or the counter was missing
        if (d) save(flag, true);
      }
      if (d && Number.isFinite(d.value)) setCount(d.value);
    })().catch(() => {}); // offline or service down: show nothing
    return () => ctl.abort();
  }, []);
  return count;
}
