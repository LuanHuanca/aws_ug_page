import { COLORES, SIMBOLOS, type Color, type Simbolo } from "@/datos/simbolos";

/** Cuadrado de color con un símbolo negro: la pieza básica de la marca. */
export function Bloque({ simbolo, color, tono, className = "" }: { simbolo: Simbolo; color?: Color; tono?: string; className?: string }) {
  return (
    <svg className={`bloque ${className}`} viewBox="0 0 140 140" aria-hidden="true">
      <rect width="140" height="140" fill={tono ?? COLORES[color ?? "naranja"]} />
      <path transform="translate(20 20)" d={SIMBOLOS[simbolo]} fill="#0b0b0d" fillRule="evenodd" />
    </svg>
  );
}
