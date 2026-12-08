// Pure CSS, no client JS. Decorative only: aria-hidden and pointer-events:none (see .ambient in globals.css).
export function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
    </div>
  );
}
