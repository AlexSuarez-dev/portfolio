"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useVisto } from "./useVisto";

/**
 * Cifra que cuenta desde 0 al aparecer ("250+" → 0, 1, 2… 250+).
 * En el HTML va el valor final (buscadores y sin JavaScript). Con "reducir
 * movimiento" no cuenta.
 */
export function Cuenta({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useVisto(ref);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!match || !visto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = match;
    const controls = animate(0, Number(num), {
      duration: 1.3,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(`${pre}${Math.round(v)}${post}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visto]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
