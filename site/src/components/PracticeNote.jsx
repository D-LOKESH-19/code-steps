import GlassCard from "./GlassCard.jsx";

// A short note about why these questions exist. `assumed` adds the explanation for the "Assumed version" badge.
export default function PracticeNote({ assumed = false }) {
  return (
    <GlassCard as="aside" className="practicenote" aria-label="About these questions">
      <span className="bulb" aria-hidden="true">💡</span>
      <div>
        <p>
          <strong>Why these questions?</strong> They are made to teach you the <strong>topic</strong> and the <strong>pattern</strong>. They are not copies of the real questions.
          Use them to <strong>think, analyse, solve and repeat</strong>. One good thought, practised again and again, will help you in many other questions.
        </p>
        {assumed && (
          <p className="assumed-note">
            <strong>Assumed version:</strong> the original question was not available, so this one is written to teach the same idea. On the real site, check the exact words and the input and output format.
          </p>
        )}
      </div>
    </GlassCard>
  );
}
