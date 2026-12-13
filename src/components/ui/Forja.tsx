"use client";

import Image from "next/image";
import { useRef } from "react";
import { useVisto } from "./useVisto";

/**
 * Logo oficial con la "aparición del logo" de la marca, sin la firma: el dragón
 * se forja de abajo arriba con un frente de brasas y al final se enciende el ojo.
 * - inicio="carga": arranca al cargar la página (solo CSS, no espera a JavaScript).
 * - inicio="visto": arranca la primera vez que entra en pantalla.
 * Con "reducir movimiento" aparece ya quieto.
 */
export function Forja({
  alt,
  sizes,
  priority,
  inicio,
}: {
  alt: string;
  sizes: string;
  priority?: boolean;
  inicio: "carga" | "visto";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useVisto(ref, "0px 0px -20% 0px");
  const estado = inicio === "carga" || visto ? "ya" : "espera";

  return (
    <div ref={ref} className="forja" data-forja={estado}>
      <Image
        src="/brand/logo-oficial-dragon.png"
        alt={alt}
        width={1254}
        height={1254}
        priority={priority}
        sizes={sizes}
        className="forja-img block aspect-square w-full"
      />
      <span aria-hidden className="forja-frente" />
      <span aria-hidden className="forja-ojo" />
    </div>
  );
}
