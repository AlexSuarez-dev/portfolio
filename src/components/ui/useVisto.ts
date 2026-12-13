"use client";

import { useEffect, useState, type RefObject } from "react";

/** true la primera vez que el elemento entra en pantalla (y ya se queda así). */
export function useVisto(ref: RefObject<Element | null>, margin = "0px 0px -15% 0px") {
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisto(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, visto]);
  return visto;
}
