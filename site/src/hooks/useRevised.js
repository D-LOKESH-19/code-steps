import { useCallback, useState } from "react";
import { load, save } from "../lib/storage.js";

const KEY = "revise:done";

// Which revision cards the student has ticked (saved in localStorage).
export default function useRevised() {
  const [done, setDone] = useState(() => new Set(load(KEY, [])));
  const toggle = useCallback((id) => {
    setDone((old) => {
      const next = new Set(old);
      next.has(id) ? next.delete(id) : next.add(id);
      save(KEY, [...next]);
      return next;
    });
  }, []);
  return [done, toggle];
}
