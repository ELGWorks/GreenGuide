/**
 * Menu label. A label with a line break ("Inside\nGreenGuide") is stacked on two lines and the
 * last line is shown in the brand colour. One-line labels render as plain text.
 */
export function NavLabel({ label }: { label: string }) {
  const lines = label.split("\n");
  if (lines.length === 1) return <>{label}</>;
  return (
    <span className="inline-flex flex-col leading-[1.1]">
      {lines.map((line, i) => (
        <span key={i} className={i === lines.length - 1 ? "nav-accent" : undefined}>
          {line}
        </span>
      ))}
    </span>
  );
}