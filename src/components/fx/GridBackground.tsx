export function GridBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 radial-fade" />
    </div>
  );
}
