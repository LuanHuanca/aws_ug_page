import { COLORES, SIMBOLOS } from "@/datos/simbolos";

const FIGURAS = Object.values(SIMBOLOS), TONOS = Object.values(COLORES);
/** Franja de símbolos que cierra la portada de las páginas interiores. */
export const Faja = () => (
  <svg className="faja" viewBox="0 0 2400 60" preserveAspectRatio="xMinYMid slice" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${i * 60} 0)`}><rect width="60" height="60" fill={TONOS[(i * 3) % TONOS.length]} /><path transform="translate(10 10) scale(.4)" d={FIGURAS[(i * 5) % FIGURAS.length]} fillRule="evenodd" /></g>)}</svg>
);
