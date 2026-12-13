import type { CSSProperties } from "react";
import { cn } from "./primitives";

/**
 * Pistas de circuito de la marca (como las de las brasas y el logo oficial):
 * pistas finas octogonales en el color de línea con su nodo; de vez en cuando
 * un pulso del acento sube por una y enciende el nodo. Decorativo.
 * `pathLength=100` hace que el pulso llegue al nodo justo cuando se enciende.
 */
const PISTAS: { d: string; nodo: [number, number]; dur: number; retraso: number }[] = [
  { d: "M0 212 H110 L140 182 H250 L272 160 V112", nodo: [272, 112], dur: 7, retraso: 0.6 },
  { d: "M600 214 H478 L448 184 V128 L468 108 H548", nodo: [548, 108], dur: 8, retraso: 3.4 },
  { d: "M332 220 V186 L354 164 H420", nodo: [420, 164], dur: 6.5, retraso: 5.2 },
  { d: "M0 146 H56 L78 124 H150", nodo: [150, 124], dur: 9, retraso: 1.9 },
];

export function Circuito({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 220"
      fill="none"
      className={cn("pointer-events-none", flip && "-scale-x-100", className)}
    >
      {PISTAS.map((p) => {
        const vars = { "--dur": `${p.dur}s`, "--retraso": `${p.retraso}s` } as CSSProperties;
        return (
          <g key={p.d} style={vars}>
            <path d={p.d} stroke="var(--linea)" strokeWidth="1.5" strokeLinejoin="round" />
            <path className="pista-pulso" d={p.d} pathLength={100} stroke="var(--carmesi)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={p.nodo[0]} cy={p.nodo[1]} r="4.5" fill="var(--fondo)" stroke="var(--suave)" strokeWidth="1.5" />
            <circle className="nodo-luz" cx={p.nodo[0]} cy={p.nodo[1]} r="4.5" fill="var(--carmesi)" />
          </g>
        );
      })}
    </svg>
  );
}
