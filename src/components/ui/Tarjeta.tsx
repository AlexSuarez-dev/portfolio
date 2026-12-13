"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "./primitives";
import { useVisto } from "./useVisto";

/**
 * Tarjeta de la marca (cardview), la misma que el motor de vídeo de `aplicar-marca`:
 * superficie lisa, filete de 2 px, línea de acento arriba a la izquierda y la
 * cresta del dragón rodeándola en el sentido de las agujas del reloj (púas curvas
 * que se hacen pequeñas hacia la cola). El resplandor del acento solo sale en
 * movimiento: al entrar en pantalla y al pasar el ratón.
 * Pila: entra desde detrás (asoma por arriba, más estrecha y apagada) y pasa delante;
 * `orden` escalona varias tarjetas seguidas.
 * El acento es una variable CSS: var(--carmesi), var(--pilar-blanco), var(--p-primario)...
 */
export function Tarjeta({
  children,
  acento = "var(--carmesi)",
  superficie,
  linea,
  orden = 0,
  className,
  style,
  ...rest
}: {
  children: ReactNode;
  acento?: string;
  superficie?: string;
  linea?: string;
  orden?: number;
  className?: string;
  style?: CSSProperties;
} & Omit<React.HTMLAttributes<HTMLElement>, "style" | "className" | "children">) {
  const ref = useRef<HTMLElement>(null);
  const visto = useVisto(ref, "0px 0px -10% 0px");
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const filtro = useId().replace(/:/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const vars = {
    "--t-acento": acento,
    "--pila-retraso": `${orden * 0.12}s`,
    ...(superficie ? { "--t-sup": superficie } : {}),
    ...(linea ? { "--t-linea": linea } : {}),
    ...style,
  } as CSSProperties;

  return (
    <article ref={ref} data-pila={visto ? "delante" : "detras"} className={cn("tarjeta", className)} style={vars} {...rest}>
      {size && <Cresta w={size.w} h={size.h} filtro={filtro} />}
      <span aria-hidden className="absolute -top-[2px] -left-[2px] h-1 w-24" style={{ background: "var(--t-acento)" }} />
      {children}
    </article>
  );
}

// Medidas de la cresta (las del motor de vídeo, a escala de la web).
const CH = 12; // alto de la púa grande
const PASO = 17; // distancia entre púas
const M = CH + 14; // margen para el resplandor
const ACENTO = 96; // ancho de la línea de acento: la cresta empieza después

/** Púas alrededor de la tarjeta, como `Tarjeta` en scripts/motor/escena.py. */
function puas(W: number, H: number) {
  const x0 = M,
    y0 = M,
    x1 = M + W,
    y1 = M + H;
  const ini = ACENTO + 10;
  const lados: [number, number, number, number, number, number, number][] = [
    // inicio x, y · dirección · normal hacia fuera · largo
    [x0 + ini, y0, 1, 0, 0, -1, W - ini - 8],
    [x1, y0 + 8, 0, 1, 1, 0, H - 15],
    [x1 - 8, y1, -1, 0, 0, 1, W - 15],
    [x0, y1 - 8, 0, -1, -1, 0, H - 25],
  ];
  const total = lados.reduce((a, l) => a + Math.max(0, l[6]), 0);
  const f = (n: number) => n.toFixed(1);
  let d = "";
  let recorrido = 0;
  let i = 0;
  for (const [bx, by, tx, ty, nx, ny, L] of lados) {
    if (L <= 0) continue;
    const n = Math.floor(L / PASO);
    for (let j = 0; j < n; j++) {
      const u = (recorrido + j * PASO) / total;
      const grande = i++ % 2 === 0;
      const hh = CH * (1 - 0.6 * u) * (grande ? 1 : 0.58);
      const bw = (grande ? 10 : 7) * (1 - 0.3 * u);
      const s0 = j * PASO + (PASO - bw) / 2;
      const P = (a: number, b: number) => `${f(bx + tx * (s0 + a) + nx * b)} ${f(by + ty * (s0 + a) + ny * b)}`;
      const px = bw + hh * 0.42;
      d += `M${P(0, 0)}Q${P(bw * 0.05, hh * 0.95)} ${P(px, hh)}Q${P(bw * 0.95, hh * 0.3)} ${P(bw, 0)}Z`;
    }
    recorrido += L;
  }
  return d;
}

function Cresta({ w, h, filtro }: { w: number; h: number; filtro: string }) {
  const d = puas(w, h);
  return (
    <svg
      aria-hidden
      className="tarjeta-cresta"
      width={w + 2 * M}
      height={h + 2 * M}
      style={{ left: -(M + 2), top: -(M + 2) }}
    >
      <defs>
        <filter id={filtro} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g className="brillo" filter={`url(#${filtro})`} style={{ color: "var(--t-acento)" }}>
        <path d={d} fill="currentColor" />
        <rect x={M} y={M} width={w} height={h} fill="none" stroke="currentColor" strokeWidth="3" opacity="0.6" />
      </g>
      <path className="puas" d={d} />
    </svg>
  );
}
