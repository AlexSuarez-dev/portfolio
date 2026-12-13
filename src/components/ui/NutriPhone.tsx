"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { AppDemo } from "@/content/projects";
import { cn } from "./primitives";

const R = 50; // radio del anillo en un viewBox de 120
const RING = 2 * Math.PI * R;
const EASE = [0.22, 1, 0.36, 1] as const;
const SYSTEM_FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"; // la de NutriApp
const noop = () => () => {};

/** Número que pasa de `from` a `value` cuando `run` pasa a true. */
function Counter({ value, from = 0, run, delay = 0 }: { value: number; from?: number; run: boolean; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !run) return;
    const controls = animate(from, value, {
      duration: 1.2,
      delay,
      ease: EASE,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [run, value, from, delay]);
  return <span ref={ref}>{run ? from : value}</span>;
}

// Iconos de línea de la barra inferior (mismo estilo que los de la app).
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const TabIcon = ({ d, className }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("size-[22px]", className)} {...stroke}>
    <path d={d} />
  </svg>
);

/**
 * Pantalla de inicio de NutriApp recreada en HTML (no es una foto), con los
 * colores de la propia app (variables --p-* de su ficha): en noche, su tema
 * oscuro; en hueso, el claro. Al entrar en pantalla sale un esqueleto de carga
 * y después se rellenan el anillo, las barras y los números. Con "reducir
 * movimiento", o sin JS, se ve directamente el estado final.
 */
export function NutriPhone({ demo, label, replayLabel }: { demo: AppDemo; label: string; replayLabel: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  // false en el servidor y al hidratar, true después: así sin JS se ve el estado final.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const armed = hydrated && !reduce; // la pantalla empieza "vacía" y se carga al verla
  const [loaded, setLoaded] = useState(false);
  const [run, setRun] = useState(0); // cambia al pulsar "ver la carga otra vez"

  // Esqueleto de carga 650 ms y después se rellenan los datos.
  useEffect(() => {
    if (!armed || !inView) return;
    const t = setTimeout(() => setLoaded(true), 650);
    return () => clearTimeout(t);
  }, [armed, inView, run]);

  const full = !armed || loaded;
  const animating = armed && loaded;
  const ratio = Math.min(demo.kcal / demo.kcalGoal, 1);
  const remaining = Math.max(demo.kcalGoal - demo.kcal, 0);
  const { meal, labels } = demo;

  // El borde de la tarjeta de comida es del macro que más kcal aporta (como en la app).
  const mealKcal = { proteina: meal.protein * 4, carbos: meal.carbs * 4, grasa: meal.fat * 9 };
  const dominant = (Object.keys(mealKcal) as (keyof typeof mealKcal)[]).reduce((a, b) => (mealKcal[b] > mealKcal[a] ? b : a));
  const chips = [
    { g: meal.protein, color: "var(--p-proteina)" },
    { g: meal.carbs, color: "var(--p-carbos)" },
    { g: meal.fat, color: "var(--p-grasa)" },
  ];

  return (
    <div ref={ref} className="flex flex-col items-center gap-5">
      <div className="rounded-[46px] border border-p-borde-foco bg-[#050608] p-2.5">
        <div
          role="img"
          aria-label={label}
          className="relative h-[640px] w-[300px] overflow-hidden rounded-[36px] bg-p-fondo px-4 pt-8 text-p-texto"
          style={{ fontFamily: SYSTEM_FONT }}
        >
          <div aria-hidden>
            {/* Cabecera: resumen diario + fecha + flechas de día */}
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold tracking-[0.05em] text-p-texto-2 uppercase">{labels.overline}</p>
                <p className="mt-0.5 text-[24px] leading-tight font-bold tracking-[-0.02em]">{demo.date}</p>
              </div>
              <div className="flex gap-1.5 pb-0.5">
                <span className="grid size-8 place-items-center rounded-full bg-p-elevada">
                  <TabIcon d="M15 6l-6 6 6 6" className="size-4" />
                </span>
                <span className="grid size-8 place-items-center rounded-full bg-p-elevada opacity-40">
                  <TabIcon d="M9 6l6 6-6 6" className="size-4" />
                </span>
              </div>
            </div>

            {/* Tarjeta principal: anillo, consumidas, progreso y macros */}
            <div className="mt-4 rounded-[24px] bg-p-superficie p-3">
              <div className="flex items-center gap-3">
                <div className="relative size-[112px] shrink-0">
                  <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                    <circle cx="60" cy="60" r={R} fill="none" stroke="var(--p-pista)" strokeWidth="10" />
                    {[18, 10].map((w) => (
                      <circle
                        key={w}
                        cx="60"
                        cy="60"
                        r={R}
                        fill="none"
                        stroke="var(--p-primario)"
                        strokeOpacity={w === 18 ? 0.18 : 1}
                        strokeWidth={w}
                        strokeLinecap="round"
                        strokeDasharray={RING}
                        strokeDashoffset={full ? RING * (1 - ratio) : RING}
                        className={cn(animating && "transition-[stroke-dashoffset] delay-150 duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]")}
                      />
                    ))}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[9px] font-bold tracking-[0.05em] text-p-texto-2 uppercase">{labels.remaining}</span>
                    <span className="text-[24px] leading-tight font-extrabold tracking-[-0.02em] tabular-nums">
                      {full ? <Counter value={remaining} from={demo.kcalGoal} run={animating} delay={0.15} /> : demo.kcalGoal}
                    </span>
                    <span className="text-[10px] font-medium text-p-texto-2">kcal</span>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                  <div className="rounded-[14px] border border-p-borde-foco bg-p-elevada p-2.5">
                    <p className="truncate text-[10.5px] font-medium text-p-texto-2">{labels.consumed}</p>
                    <p className="text-[24px] leading-tight font-extrabold text-p-primario tabular-nums">
                      {full ? <Counter value={demo.kcal} run={animating} delay={0.15} /> : 0}
                    </p>
                    <p className="truncate text-[10.5px] font-medium text-p-texto-2">/ {demo.kcalGoal} kcal</p>
                  </div>
                  <div className="flex items-baseline justify-between px-0.5">
                    <span className="text-[10.5px] font-medium text-p-texto-2">{labels.progress}</span>
                    <span className="text-[13px] font-bold text-p-primario tabular-nums">{full ? Math.round(ratio * 100) : 0}%</span>
                  </div>
                </div>
              </div>

              <div className="my-3.5 h-px bg-p-borde" />

              <div className="flex gap-1">
                {demo.macros.map((m, i) => {
                  const color = `var(--p-${m.color})`;
                  const pct = Math.round((m.value / m.goal) * 100);
                  return (
                    <div key={m.label} className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-[12px] border border-p-borde-foco bg-p-elevada px-1.5 py-2">
                      <div className="flex items-baseline justify-between gap-0.5">
                        <span className="truncate text-[10px] font-bold tracking-[-0.01em]" style={{ color }}>
                          {m.label}
                        </span>
                        <span className="text-[9px] font-medium text-p-texto-3 tabular-nums">{full ? pct : 0}%</span>
                      </div>
                      <p className="text-[9.5px] font-medium text-p-texto-3 tabular-nums">
                        <span className="text-[13px] font-bold text-p-texto">
                          {full ? <Counter value={m.value} run={animating} delay={0.3 + i * 0.12} /> : 0}g
                        </span>{" "}
                        / {m.goal}g
                      </p>
                      <div className="h-[5px] overflow-hidden rounded-full bg-p-pista">
                        <div
                          className={cn("h-full rounded-full", animating && "transition-[width] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]")}
                          style={
                            {
                              background: color,
                              boxShadow: `0 0 8px color-mix(in srgb, ${color} var(--p-halo), transparent)`,
                              width: full ? `${Math.min(pct, 100)}%` : "0%",
                              transitionDelay: `${0.3 + i * 0.12}s`,
                            } as CSSProperties
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Comidas de hoy */}
            <div className="mt-5 flex items-baseline justify-between">
              <p className="text-[11px] font-bold tracking-[0.05em] text-p-texto-2 uppercase">{labels.meals}</p>
              <p className="text-[10.5px] font-medium text-p-texto-3">{labels.records}</p>
            </div>
            {full ? (
              <div
                className={cn("mt-2.5 rounded-[20px] border bg-p-superficie p-3.5", animating && "animate-[slide-in_0.45s_cubic-bezier(0.22,1,0.36,1)_1.1s_both]")}
                style={{ borderColor: `color-mix(in srgb, var(--p-${dominant}) 55%, transparent)` }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[14px] font-semibold">{meal.name}</p>
                  <p className="shrink-0 text-[14px] font-bold text-p-primario tabular-nums">{meal.kcal} kcal</p>
                </div>
                <div className="mt-2 flex gap-1.5">
                  {chips.map((c) => (
                    <span
                      key={c.color}
                      className="rounded-[10px] px-2 py-[3px] text-[11px] font-bold tabular-nums"
                      style={{ color: c.color, background: `color-mix(in srgb, ${c.color} 16%, transparent)` }}
                    >
                      {c.g}g
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-2.5 flex flex-col gap-2 rounded-[20px] bg-p-superficie p-3.5">
                <div className="skeleton h-3.5 w-[70%]" />
                <div className="skeleton h-2.5 w-[50%]" />
              </div>
            )}
          </div>

          {/* Barra inferior: inicio, escribir, foto (botón central), coach y perfil */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-around border-t border-p-borde bg-p-superficie px-3">
            <TabIcon d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" className="text-p-primario" />
            <TabIcon d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" className="text-p-texto-2" />
            <span
              className="-mt-7 grid size-14 place-items-center rounded-full bg-p-primario text-p-sobre-primario"
              style={{ boxShadow: "0 0 14px color-mix(in srgb, var(--p-primario) var(--p-halo), transparent)" }}
            >
              <svg viewBox="0 0 24 24" className="size-[26px]" {...stroke} strokeWidth={2.25}>
                <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
                <circle cx="12" cy="13.5" r="3.5" />
              </svg>
            </span>
            <TabIcon d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" className="text-p-texto-2" />
            <TabIcon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" className="text-p-texto-2" />
          </div>
        </div>
      </div>

      {armed && (
        <button
          type="button"
          onClick={() => {
            setLoaded(false);
            setRun((r) => r + 1);
          }}
          className="min-h-10 border border-dashed border-p-borde-foco px-3.5 font-mono text-sm text-p-texto-2 transition-colors hover:border-p-texto-2 hover:text-p-texto"
        >
          ↻ {replayLabel}
        </button>
      )}
    </div>
  );
}
