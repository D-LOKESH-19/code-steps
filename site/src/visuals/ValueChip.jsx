import { fmt } from "../lib/format.js";

// Name and value. Flashes when `flash` is true (the key changes each step, so the flash replays).
export default function ValueChip({ name, value, flash }) {
  return (
    <div className={`vchip ${flash ? "flash" : ""}`}>
      <span className="vn">{name}</span>
      <span className="vv">{fmt(value)}</span>
    </div>
  );
}
