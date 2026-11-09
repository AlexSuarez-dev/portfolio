import type { CSSProperties } from "react";
import { cn } from "./primitives";

/**
 * Luz de un neón sobre la pared de ladrillo del fondo de la web.
 * Va dentro de un contenedor `relative` sin z-index (si no, se queda
 * detrás del fondo de ese contenedor). `at` y `size` son los de un
 * radial-gradient: dónde está la luz y hasta dónde llega.
 */
export function Lamp({
  at,
  size,
  strong,
  className,
}: {
  at?: string;
  size?: string;
  strong?: boolean;
  className?: string;
}) {
  const style = {
    ...(at && { "--lamp-at": at }),
    ...(size && { "--lamp-size": size }),
    ...(strong && { "--lamp-color": "var(--lamp-strong)" }),
  } as CSSProperties;
  return <div aria-hidden className={cn("lamp absolute inset-0 -z-10", className)} style={style} />;
}

const tubeAt = {
  left: "md:left-[22%]",
  right: "md:left-[78%]",
  center: "",
};
const lampAt = {
  left: "md:[--lamp-at:22%_0%]",
  right: "md:[--lamp-at:78%_0%]",
  center: "",
};

/**
 * Tubo de neón corto bajo el borde de arriba de una sección, con su luz
 * sobre el ladrillo. En móvil siempre va centrado; en escritorio se
 * alternan izquierda y derecha a lo largo de la página.
 */
export function CeilingLight({ side = "center" }: { side?: keyof typeof tubeAt }) {
  return (
    <>
      <Lamp className={cn("[--lamp-at:50%_0%]", lampAt[side])} />
      <span
        aria-hidden
        className={cn("neon-bar absolute top-0 left-1/2 h-[3px] w-44 -translate-x-1/2 rounded-b-full sm:w-56", tubeAt[side])}
      />
    </>
  );
}
