export default function Delta({
  before,
  after,
  size,
}: {
  before: string;
  after: string;
  size?: "" | "delta--lg" | "delta--xl";
}) {
  return (
    <span className={`delta ${size}`}>
      <span className="delta__before">{before}</span>
      <span className="delta__arrow" aria-hidden="true">→</span>
      <span className="delta__after">{after}</span>
    </span>
  );
}
