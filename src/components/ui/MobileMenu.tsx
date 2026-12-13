"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { esActiva, SECCIONES, useSeccionActiva } from "./useSeccionActiva";

type Item = { href: string; label: string };

/** Menú desplegable para móvil (se oculta a partir de pantallas grandes). */
export function MobileMenu({ items, openLabel, closeLabel }: { items: Item[]; openLabel: string; closeLabel: string }) {
  const [open, setOpen] = useState(false);
  const activa = useSeccionActiva(SECCIONES);

  // Cerrar con la tecla Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        className="grid size-11 place-items-center border border-suave text-tinta transition-colors hover:border-tinta"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-b border-linea bg-fondo px-5 py-3"
          >
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={esActiva(item.href, activa) ? "location" : undefined}
                    className="font-display engordada-sub flex min-h-12 items-center gap-3 border-b border-linea text-xl text-tinta last:border-0 aria-[current]:before:block aria-[current]:before:h-5 aria-[current]:before:w-1 aria-[current]:before:bg-carmesi aria-[current]:before:content-['']"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
