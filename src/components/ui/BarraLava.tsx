"use client";

import { useEffect, useRef } from "react";

/**
 * Barra de scroll de lava (escritorio, ratón o touchpad). La barra nativa no se
 * puede animar ni repintar al bajar, así que se oculta (globals.css) y se dibuja
 * esta: riel de roca apagada, rastro de lava que fluye detrás de la barra y barra
 * de roca agrietada con lava en las grietas. El scroll sigue siendo el nativo
 * (rueda, teclado, touchpad); aquí solo se arrastra la barra o se pulsa el riel.
 * Es decorativa para lectores de pantalla (aria-hidden): no cambia cómo se navega.
 */
export function BarraLava() {
  const riel = useRef<HTMLDivElement>(null);
  const rastro = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    let alto = 0; // alto de la barra en px

    const medidas = () => {
      const vista = window.innerHeight;
      const total = root.scrollHeight;
      const recorrido = Math.max(1, total - vista);
      alto = Math.max(40, (vista * vista) / total);
      return { vista, recorrido, hueco: vista - alto };
    };
    const pintar = () => {
      frame = 0;
      const { recorrido, hueco } = medidas();
      const arriba = (Math.min(window.scrollY, recorrido) / recorrido) * hueco;
      if (riel.current) riel.current.style.display = recorrido > 1 ? "" : "none";
      if (barra.current) {
        barra.current.style.height = `${alto}px`;
        barra.current.style.transform = `translateY(${arriba}px)`;
      }
      if (rastro.current) rastro.current.style.height = `${arriba + alto / 2}px`;
    };
    const pedir = () => {
      if (!frame) frame = requestAnimationFrame(pintar);
    };

    // Arrastrar la barra: el desplazamiento del puntero se traduce a scroll de página.
    let inicioY = 0;
    let inicioScroll = 0;
    const mover = (e: PointerEvent) => {
      const { recorrido, hueco } = medidas();
      const top = inicioScroll + ((e.clientY - inicioY) * recorrido) / Math.max(1, hueco);
      window.scrollTo({ top, behavior: "instant" });
    };
    const soltar = (e: PointerEvent) => {
      barra.current?.releasePointerCapture(e.pointerId);
      barra.current?.removeAttribute("data-arrastrando");
      barra.current?.removeEventListener("pointermove", mover);
    };
    const agarrar = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      inicioY = e.clientY;
      inicioScroll = window.scrollY;
      barra.current?.setPointerCapture(e.pointerId);
      barra.current?.setAttribute("data-arrastrando", "");
      barra.current?.addEventListener("pointermove", mover);
    };
    // Pulsar el riel: la barra salta hasta ahí.
    const saltar = (e: PointerEvent) => {
      const { recorrido, hueco } = medidas();
      const top = ((e.clientY - alto / 2) / Math.max(1, hueco)) * recorrido;
      window.scrollTo({ top, behavior: "smooth" });
    };

    const b = barra.current;
    const r = riel.current;
    b?.addEventListener("pointerdown", agarrar);
    b?.addEventListener("pointerup", soltar);
    b?.addEventListener("pointercancel", soltar);
    r?.addEventListener("pointerdown", saltar);
    pintar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    const ro = new ResizeObserver(pedir);
    ro.observe(document.body);
    return () => {
      b?.removeEventListener("pointerdown", agarrar);
      b?.removeEventListener("pointerup", soltar);
      b?.removeEventListener("pointercancel", soltar);
      b?.removeEventListener("pointermove", mover);
      r?.removeEventListener("pointerdown", saltar);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={riel} aria-hidden className="barra-lava">
      <div ref={rastro} className="barra-lava-rastro" />
      <div ref={barra} className="barra-lava-roca" />
    </div>
  );
}
