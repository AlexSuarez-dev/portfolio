"use client";

import { useRef, type ReactNode } from "react";
import { useVisto } from "./useVisto";

/**
 * Marca su contenido con data-visto="si" cuando entra en pantalla, para que el
 * CSS arranque la animación en ese momento (p. ej. las escamas que se rellenan).
 * Sin JavaScript, la regla <noscript> de layout.tsx lo deja todo visible.
 */
export function Visto({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useVisto(ref);
  return (
    <span ref={ref} data-visto={visto ? "si" : "no"} className={className}>
      {children}
    </span>
  );
}
