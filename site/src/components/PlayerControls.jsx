const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
    <path d={d} />
  </svg>
);
const ICON = {
  restart: "M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z",
  prev: "M6 6h2v12H6zM9.5 12 18 18V6z",
  next: "M16 6h2v12h-2zM6 18l8.5-6L6 6z",
  play: "M8 5v14l11-7z",
  pause: "M6 5h4v14H6zM14 5h4v14h-4z",
};

export default function PlayerControls({ player, total }) {
  const { index, last, playing, speed, setSpeed, goTo, next, prev, restart, toggle } = player;
  return (
    <div className="controls">
      <div className="ctl-buttons">
        <button className="btn icon" onClick={restart} aria-label="Restart"><Icon d={ICON.restart} /><span>Restart</span></button>
        <button className="btn icon" onClick={prev} disabled={index === 0} aria-label="Previous step"><Icon d={ICON.prev} /><span>Previous</span></button>
        <button className="btn icon primary" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
          <Icon d={playing ? ICON.pause : ICON.play} />
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
        <button className="btn icon" onClick={next} disabled={index >= last} aria-label="Next step"><Icon d={ICON.next} /><span>Next</span></button>
      </div>
      <div className="ctl-speed" role="group" aria-label="Speed">
        {[0.5, 1, 2].map((s) => (
          <button key={s} className={`speed ${speed === s ? "on" : ""}`} aria-pressed={speed === s} onClick={() => setSpeed(s)}>
            {s}x
          </button>
        ))}
      </div>
      <label className="ctl-slider">
        <span className="sr">Step</span>
        <input type="range" min="0" max={last} value={index} onChange={(e) => goTo(e.target.value)} aria-valuetext={`Step ${index + 1} of ${total}`} />
        <span className="ctl-count">{index + 1} / {total}</span>
      </label>
    </div>
  );
}
