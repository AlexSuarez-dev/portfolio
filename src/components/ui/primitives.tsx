import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Cuenta } from "./Cuenta";
import { Visto } from "./Visto";

// Une clases ignorando valores vacíos.
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

/** Pilar de acento de la marca. Uno por bloque, nunca los tres juntos. */
export type Tone = "carmesi" | "blanco" | "marino";

const toneText: Record<Tone, string> = {
  carmesi: "text-carmesi",
  blanco: "text-pilar-blanco",
  marino: "text-marino",
};
const toneBg: Record<Tone, string> = {
  carmesi: "bg-carmesi",
  blanco: "bg-pilar-blanco",
  marino: "bg-marino",
};
const toneBorder: Record<Tone, string> = {
  carmesi: "border-carmesi",
  blanco: "border-pilar-blanco",
  marino: "border-marino",
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Pone en JetBrains Mono los números de un texto (regla de la marca:
 * todas las cifras van en mono). "250+ commits" → <mono>250+</mono> commits.
 */
export function Nums({ children }: { children: string }) {
  const parts = children.split(/(\d+(?:[.,]\d+)*\+?%?)/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="font-mono text-[0.94em]">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

// Forma de la escama de la marca (caja de 44 × 30).
const ESCAMA = "M3 4 Q22 -3 41 4 L36 21 Q22 31 8 21 Z";

/**
 * Una escama: rellena (hecho) o solo contorno (pendiente). Toma el color del texto.
 * Las rellenas llevan `escama-llena`: dentro de <Visto> se rellenan una a una (`i` = orden).
 */
export function Escama({ done, i = 0, className }: { done: boolean; i?: number; className?: string }) {
  return (
    <svg viewBox="-2 -2 48 34" aria-hidden className={cn("h-[15px] w-[22px] shrink-0 overflow-visible", className)}>
      {/* contorno siempre; el relleno de las hechas es el que se anima */}
      <path d={ESCAMA} fill="none" stroke="currentColor" strokeWidth={done ? 0 : 2.5} strokeLinejoin="round" />
      {done && <path d={ESCAMA} fill="currentColor" className="escama-llena" style={{ "--i": i } as CSSProperties} />}
    </svg>
  );
}

/** Fila de escamas de progreso: `done` de `total` rellenas, que se rellenan una a una al aparecer. */
export function Escamas({ total, done, tone = "carmesi", className }: { total: number; done: number; tone?: Tone; className?: string }) {
  return (
    <Visto className={cn("flex items-center gap-1.5", toneText[tone], className)}>
      {Array.from({ length: total }, (_, i) => (
        <Escama key={i} done={i < done} i={i} />
      ))}
    </Visto>
  );
}

/** Línea de acento: 120 × 4 bajo un título, 96 × 4 antes de un subtítulo. */
export function AccentLine({ tone = "carmesi", variant = "title", className }: { tone?: Tone; variant?: "title" | "sub"; className?: string }) {
  return <span aria-hidden className={cn("block h-1 shrink-0", variant === "title" ? "w-[120px]" : "w-24", toneBg[tone], className)} />;
}

/**
 * Cabecera de sección: escamas con el contador (01 / 05), título en Syne Mono
 * engordada y línea de acento debajo.
 */
export function SectionHeading({
  index,
  total,
  title,
  intro,
  tone = "carmesi",
  className,
}: {
  index: number;
  total: number;
  title: string;
  intro?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-6", className)}>
      <div aria-hidden className="flex items-center gap-4">
        <Escamas total={total} done={index} tone={tone} />
        <span className="font-mono text-sm font-bold tracking-[-0.02em] text-suave">
          {pad(index)} / {pad(total)}
        </span>
      </div>
      <div className="flex flex-col gap-5">
        <h2 className="font-display engordada text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] text-tinta">{title}</h2>
        <AccentLine tone={tone} />
      </div>
      {intro && <p className="max-w-xl text-lg leading-relaxed text-parrafo">{intro}</p>}
    </header>
  );
}

/** Subtítulo de bloque: línea de 96 × 4 y texto en Syne Mono. */
export function SubHeading({ children, tone = "carmesi", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <AccentLine tone={tone} variant="sub" />
      <h3 className="font-display engordada-sub text-2xl leading-tight text-tinta sm:text-[28px]">{children}</h3>
    </div>
  );
}

/** Marco de foto "visor": cuatro esquinas de 3 px en el color del pilar. */
export function Visor({ children, tone = "carmesi", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  const corner = cn("pointer-events-none absolute size-10 sm:size-16", toneBorder[tone]);
  return (
    <div className={cn("relative p-3 sm:p-4", className)}>
      <span aria-hidden className={cn(corner, "top-0 left-0 border-t-[3px] border-l-[3px]")} />
      <span aria-hidden className={cn(corner, "top-0 right-0 border-t-[3px] border-r-[3px]")} />
      <span aria-hidden className={cn(corner, "bottom-0 left-0 border-b-[3px] border-l-[3px]")} />
      <span aria-hidden className={cn(corner, "right-0 bottom-0 border-r-[3px] border-b-[3px]")} />
      {children}
    </div>
  );
}

/**
 * Cifra de la marca: etiqueta + número grande en mono + unidad aparte en mayúsculas.
 * Los colores se pueden cambiar (p. ej. dentro de la ficha de un proyecto).
 */
export function Cifra({
  label,
  value,
  unit,
  className,
  labelClassName = "text-suave",
  valueClassName = "text-carmesi",
  unitClassName = "text-tinta",
}: {
  label: string;
  value: string;
  unit?: string;
  className?: string;
  labelClassName?: string;
  valueClassName?: string;
  unitClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className={cn("text-[15px]", labelClassName)}>{label}</span>
      <span className="flex items-baseline gap-2">
        <span className={cn("font-mono text-5xl leading-none font-bold tracking-[-0.02em] sm:text-6xl", valueClassName)}>
          <Cuenta value={value} />
        </span>
        {unit && <span className={cn("font-mono text-sm font-bold tracking-[0.04em] uppercase", unitClassName)}>{unit}</span>}
      </span>
    </div>
  );
}

/** Contenedor de sección con ancho máximo y márgenes laterales. */
export function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("overflow-x-clip border-t border-linea", className)}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-5 py-20 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}

type ButtonLinkProps = ComponentProps<"a"> & { variant?: "primary" | "ghost" };

// Botones rectos (radio 0). Principal: carmesí con texto blanco (4,9:1).
export const buttonStyles = {
  base: "btn-brasa inline-flex min-h-12 items-center justify-center gap-2 px-5 text-base font-semibold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
  primary: "bg-carmesi text-white hover:bg-carmesi-hondo",
  ghost: "border border-suave text-tinta hover:border-tinta hover:bg-superficie",
};

/** Enlace con aspecto de botón. Los externos se abren en otra pestaña. */
export function ButtonLink({ variant = "ghost", className, href = "", children, ...rest }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
      className={cn(buttonStyles.base, buttonStyles[variant], className)}
    >
      {children}
    </a>
  );
}
