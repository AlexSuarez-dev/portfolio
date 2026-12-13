"use client";

import { esActiva, SECCIONES, useSeccionActiva } from "./useSeccionActiva";

type Item = { href: string; label: string };

/** Menú de escritorio: brillo al pasar, línea rayada en hover y línea roja opaca en la sección actual. */
export function NavLinks({ items }: { items: Item[] }) {
  const activa = useSeccionActiva(SECCIONES);
  return (
    <ul className="flex items-center gap-7 text-[15px] text-parrafo">
      {items.map((item) => {
        const actual = esActiva(item.href, activa);
        return (
          <li key={item.href}>
            <a href={item.href} aria-current={actual ? "location" : undefined} className="nav-link inline-flex min-h-11 items-center">
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
