import Image from "next/image";
import { cn } from "./primitives";

type PhotoProps = {
  src?: string;
  alt: string;
  label?: string; // qué foto falta (solo se ve en el hueco vacío)
  pendingText: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  framed?: boolean; // false = sin borde ni fondo (p. ej. dentro de un móvil)
};

/**
 * Foto. Si todavía no hay foto (`src` vacío), dibuja un hueco rayado
 * indicando cuál falta, para ver el diseño final desde ya.
 * Para la forma del hueco, pasa un `aspect-*` o una altura en `className`.
 * Para enmarcarla como pide la marca, envuélvela en <Visor>.
 */
export function Photo({ src, alt, label, pendingText, sizes, className, priority, framed = true }: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden", framed && "border border-linea bg-superficie", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div role="img" aria-label={alt} className="photo-placeholder absolute inset-0 flex items-end p-4">
          <span className="border border-linea bg-fondo px-2.5 py-1 font-mono text-sm text-suave">
            {pendingText}
            {label ? `: ${label}` : ""}
          </span>
        </div>
      )}
    </div>
  );
}
