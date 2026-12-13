"use client";

import { useEffect, useState } from "react";

// Secciones que marcan el menú, en el orden de la página.
export const SECCIONES = ["projects", "experience", "about", "contact"] as const;
// Stack vive dentro de Experiencia (lado a lado en escritorio): con el scroll no se
// pueden distinguir, así que se marca Experiencia salvo que elijas Stack en el menú.
const DENTRO: Record<string, string> = { skills: "experience" };
const ENLAZABLES = new Set<string>([...SECCIONES, ...Object.keys(DENTRO)]);

/** ¿El enlace "#id" corresponde a la sección activa? Solo una a la vez. */
export const esActiva = (href: string, activa: string | null) => activa !== null && href.slice(1) === activa;

/**
 * Sección que se está viendo: la última cuyo comienzo ha pasado el 35 % de la
 * pantalla (al llegar al final de la página, la última).
 * Al hacer clic en un enlace del menú se marca esa sección al momento y la línea
 * no se mueve mientras la página se desliza hasta ella (si no, iría saltando por
 * las secciones intermedias).
 */
export function useSeccionActiva(ids: readonly string[]) {
  const [activa, setActiva] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    let bloqueo = false;
    let finBloqueo = 0;
    let elegida: string | null = null; // la que elegiste en el menú (para Stack)

    const base = () => {
      const linea = window.innerHeight * 0.35;
      let actual: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= linea) actual = id;
      }
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      return alFinal ? ids[ids.length - 1] : actual;
    };

    const calcular = () => {
      frame = 0;
      if (bloqueo) return;
      const b = base();
      // Si elegiste una subsección (Stack) y sigues en su sección, se queda marcada.
      if (elegida && DENTRO[elegida] === b) return setActiva(elegida);
      elegida = null;
      setActiva(b);
    };
    const pedir = () => {
      if (!frame) frame = requestAnimationFrame(calcular);
    };

    const soltar = () => {
      bloqueo = false;
      window.clearTimeout(finBloqueo);
      pedir();
    };
    const alClicar = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id || !ENLAZABLES.has(id)) return;
      elegida = id;
      bloqueo = true;
      setActiva(id);
      // Se suelta al acabar el deslizamiento (o a los 1,2 s si el navegador no avisa).
      window.clearTimeout(finBloqueo);
      finBloqueo = window.setTimeout(soltar, 1200);
    };

    calcular();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("scrollend", soltar);
    window.addEventListener("resize", pedir);
    document.addEventListener("click", alClicar);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("scrollend", soltar);
      window.removeEventListener("resize", pedir);
      document.removeEventListener("click", alClicar);
      window.clearTimeout(finBloqueo);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return activa;
}
