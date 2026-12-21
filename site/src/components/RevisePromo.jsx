import { Link } from "react-router-dom";
import GlassCard from "./GlassCard.jsx";

// Big card on the home page that opens the "Revise before you start" page.
export default function RevisePromo() {
  return (
    <GlassCard as="aside" className="promo" aria-label="Revise before you start">
      <span className="promo-icon" aria-hidden="true">📖</span>
      <h2>Revise before you start</h2>
      <p>Built-in functions in Python and Java, side by side.</p>
      <Link to="/revise" className="btn primary">Open the revision page →</Link>
    </GlassCard>
  );
}
