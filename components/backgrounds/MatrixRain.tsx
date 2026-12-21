// Two tiled, composited layers keep the hero moving without JS frame loops.
export default function MatrixRain() {
  return (
    <div
      aria-hidden="true"
      className="matrix-rain absolute inset-0 pointer-events-none overflow-hidden"
    />
  );
}
