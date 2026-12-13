import type { CSSProperties } from "react";

/** Brasas que suben al final de la página. Valores fijos (pseudoaleatorios) para no
 *  descuadrar la hidratación; CSS puro, se apagan con prefers-reduced-motion. */
const BRASAS = Array.from({ length: 22 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(r(1) * 100).toFixed(1)}%`,
    "--t": `${(2 + r(2) * 3).toFixed(1)}px`,
    "--d": `${(5 + r(3) * 5).toFixed(1)}s`,
    "--r": `${(-r(4) * 10).toFixed(1)}s`,
    "--x": `${Math.round((r(5) - 0.5) * 80)}px`,
  } as CSSProperties;
});

export function Brasas() {
  return (
    <div className="brasas" aria-hidden="true">
      {BRASAS.map((style, i) => (
        <span key={i} className="brasa" style={style} />
      ))}
    </div>
  );
}
