"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Línea de lava bajo la cabecera que se llena según bajas. Solo en móvil y
 * pantallas táctiles, donde la barra de scroll no se puede personalizar.
 */
export function LavaProgreso() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return (
    <motion.span
      aria-hidden
      style={{ scaleX }}
      className="lava-progreso absolute inset-x-0 -bottom-px block h-[3px] origin-left lg:hidden pointer-coarse:block"
    />
  );
}
