export default function Chip({ label, value }) {
  return (
    <div className="typechip">
      <span className="k">{label}</span>
      <span className="v">{value}</span>
    </div>
  );
}
