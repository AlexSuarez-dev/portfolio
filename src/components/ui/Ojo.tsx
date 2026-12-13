import { OJO_PATH, OJO_VIEWBOX } from "./ojo-path";

/** Ojo del dragón. La marca lo reserva para el avatar y la firma horizontal (cabecera). */
export function Ojo({ className }: { className?: string }) {
  return (
    <svg viewBox={OJO_VIEWBOX} aria-hidden className={className}>
      <path d={OJO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
