import { useCallback, useState } from "react";
import { load, save } from "../lib/storage.js";

const KEY = "user:name";
const clean = (s) => {
  const t = s.replace(/\s+/g, " ").trim().slice(0, 30);
  return t.charAt(0).toUpperCase() + t.slice(1); // loki -> Loki
};

// The student's name, kept only in this browser (localStorage).
export default function useName() {
  const [name, setName] = useState(() => load(KEY, ""));
  const update = useCallback((value) => {
    const v = clean(value);
    setName(v);
    save(KEY, v);
  }, []);
  return [name, update];
}
