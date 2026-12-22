import { useCallback, useEffect, useState } from "react";

// Controls for stepping through a list of steps.
export default function usePlayer(steps) {
  const last = Math.max(steps.length - 1, 0);
  const [rawIndex, setIndex] = useState(0);
  // When the list of steps becomes shorter (for example after Reset), never point past its end.
  const index = Math.min(rawIndex, last);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // A new list of steps (for example a run of the student's input) starts from the beginning.
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing) return undefined;
    if (index >= last) {
      setPlaying(false);
      return undefined;
    }
    const t = setTimeout(() => setIndex((i) => Math.min(i + 1, last)), 1000 / speed);
    return () => clearTimeout(t);
  }, [playing, index, speed, last]);

  const goTo = useCallback((n) => setIndex(Math.max(0, Math.min(Number(n), last))), [last]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const restart = useCallback(() => {
    setIndex(0);
    setPlaying(false);
  }, []);
  const toggle = useCallback(() => {
    if (index >= last) setIndex(0);
    setPlaying((p) => !p);
  }, [index, last]);

  return { index, last, playing, speed, setSpeed, goTo, next, prev, restart, toggle, atEnd: index >= last };
}
