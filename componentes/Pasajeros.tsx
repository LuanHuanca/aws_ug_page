import { SIMBOLOS, type Simbolo } from "@/datos/simbolos";

// Pasajeros del teleférico, centrados en x.
export function Cholita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-25 62q0-30 25-30t25 30Z" fill="#ff4d9a" /><path d="M-25 62q4-24 18-28l14 28Z" fill="#ffc61a" /><path d="M-13 14q-5 18-3 32M13 14q5 18 3 32" stroke="#1d0f16" strokeWidth="6" strokeLinecap="round" fill="none" /><circle cy="14" r="17" fill="#d08a5c" /><path d="M-13 2a13 16 0 0 1 26 0Z" fill="#4a2616" /><rect x="-22" y="-1" width="44" height="6" rx="3" fill="#4a2616" /><circle cx="-6" cy="15" r="2.2" /><circle cx="6" cy="15" r="2.2" /><path d="M-6 21q6 6 12 0" stroke="#5a1d16" strokeWidth="2.5" fill="none" strokeLinecap="round" /><circle cx="-10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /><circle cx="10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /></g>;
}
export function Dev({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-24 62q0-30 24-30t24 30Z" fill="#2b2f6b" /><circle cy="14" r="17" fill="#e6ab7c" /><path d="M-18 12a18 19 0 0 1 36 0Z" fill="#3ddc4a" /><path d="M-18 12v16M18 12v16" stroke="#3ddc4a" strokeWidth="6" strokeLinecap="round" /><path d="M-17 7H17" stroke="#ff4d9a" strokeWidth="5" strokeDasharray="5 4" /><circle cy="-8" r="5" fill="#ffc61a" /><circle cx="-6" cy="16" r="2.2" /><circle cx="6" cy="16" r="2.2" /><path d="M-5 22q5 5 10 0" stroke="#5a1d16" strokeWidth="2.5" fill="none" strokeLinecap="round" /><rect x="-20" y="44" width="40" height="24" rx="4" fill="#dfe4f2" /><circle cy="55" r="4" fill="#ff5a1f" /></g>;
}
export function Llamita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-15 66V18q0-18 16-18t17 16v50Z" fill="#fff6e6" /><path d="M-11 4l-3-17 9 11ZM8 2l6-15 3 17Z" fill="#fff6e6" /><ellipse cx="4" cy="22" rx="11" ry="9" fill="#ecd3b0" /><path d="M0 21q4 3 8 0" stroke="#4a2616" strokeWidth="2.5" fill="none" strokeLinecap="round" /><circle cx="-5" cy="11" r="2.300" /><circle cx="11" cy="11" r="2.300" /><path d="M-16 44H18" stroke="#ff4d9a" strokeWidth="8" /><path d="M-16 50H18" stroke="#ffc61a" strokeWidth="4" /></g>;
}

// Contornos de la cabina de Mi Teleférico: perfil abombado, un frente ancho y un costado en fuga.
const FRENTE = "M-68 75L2 83Q12 84 14 93Q22 137 10 186Q7 196-3 195L-60 187Q-70 186-74 176Q-92 128-78 84Q-75 74-68 75Z";
const COSTADO = "M0 83L64 71Q72 70 75 78Q95 122 74 169Q71 177 63 180L-4 195Z";
const VIDRIO_F = "M-64 83L-1 90Q6 91 7 98Q14 137 4 180Q2 187-6 186L-55 180Q-63 179-66 171Q-82 128-71 90Q-69 82-64 83Z";
const VIDRIO_C = "M20 90L61 82Q67 81 69 86Q87 122 68 163Q66 169 60 171L17 181Q29 137 20 90Z";

/** Cabina vista desde la esquina, con la pinza en (0, 0): la foto o el símbolo al frente y los pasajeros al costado. */
export function Cabina({ n, tono, foto, simbolo }: { n: number; tono: string; foto?: string; simbolo?: Simbolo }) {
  const [A, B] = [[Cholita, Dev], [Llamita, Cholita], [Dev, Llamita]][n % 3], id = simbolo ?? `c${n}`;
  const mezcla = (pct: number, con: string) => ({ fill: `color-mix(in srgb, ${tono} ${pct}%, ${con})` });
  return (
    <svg className="cabina" viewBox="-96 -10 192 210" aria-hidden="true">
      <clipPath id={`f-${id}`}><path d={VIDRIO_F} /></clipPath><clipPath id={`l-${id}`}><path d={VIDRIO_C} /></clipPath>
      <path d="M0 2C-2 18-17 24-16 41C-15 54-4 59 8 59" stroke="#6f7390" strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M-2 6C-5 20-19 25-18 41C-17 51-10 55-3 57" stroke="#c3c7da" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="-17" y="-6" width="34" height="11" rx="4" fill="#2a2740" /><circle cx="-10" r="4.5" fill="#9a9fb8" /><circle cx="10" r="4.5" fill="#9a9fb8" />
      <path d="M-66 77L-52 64L50 58L68 73L2 86Z" fill="#a9adc4" /><path d="M2 86L50 58L68 73Z" fill="#8a8fab" />
      <path d="M-46 53L12 57L16 75L-54 68Z" fill="#26346b" stroke="#e3e6f2" strokeWidth="2.5" strokeLinejoin="round" /><path d="M-31 54L-37 70M-17 55L-19 72M-2 56L-1 73M-50 60.5L14 66" stroke="#7f92d6" strokeWidth="1.2" />
      <path d={COSTADO} style={mezcla(72, "#1b1430")} /><path d={FRENTE} style={mezcla(100, "#fff")} />
      <path d="M-68 77L2 85Q10 86 12 94" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" />
      <g clipPath={`url(#f-${id})`}>
        <g transform="matrix(1 .113 0 1 -78 80)">
          <rect width="92" height="112" fill="#fff" />
          {foto && <image href={foto} x="3" width="85" height="73" preserveAspectRatio="none" />}
          {simbolo && <path d={SIMBOLOS[simbolo]} transform="translate(16 7) scale(.58)" fillRule="evenodd" fill="#1b1430" />}
          <rect y="73" width="92" height="40" style={mezcla(84, "#1b1430")} /><path d="M0 73H92" stroke="#fff" strokeWidth="2.5" />
          <path d="M29 97L38 83L43 90L50 80L57 89L60 86L66 97Z" fill="#fff" />
        </g>
        <path d="M-52 78H-36L-66 154H-82Z" fill="#fff" opacity=".2" />
      </g>
      <path d={VIDRIO_F} fill="none" stroke="#1b1430" strokeWidth="2.5" />
      <g clipPath={`url(#l-${id})`}>
        <path d="M10 70H92V190H10Z" fill="#bfe6fb" /><path d="M10 118L92 100V190H10Z" fill="#8fc4e6" />
        <g transform="matrix(1 -.2 0 1 0 10)"><g transform="translate(38 114) scale(.7)"><A x={0} /></g><g transform="translate(62 119) scale(.72)"><B x={0} /></g></g>
        <path d="M10 161L92 142V190H10Z" style={mezcla(60, "#1b1430")} /><path d="M10 161L92 142" stroke="#fff" strokeWidth="2.5" opacity=".85" />
        <path d="M48 76H58L42 186H30Z" fill="#fff" opacity=".22" />
      </g>
      <path d={VIDRIO_C} fill="none" stroke="#1b1430" strokeWidth="2.5" />
      <g fill="#2a2740"><rect x="-91" y="116" width="10" height="30" rx="5" /><rect x="12" y="124" width="10" height="32" rx="5" /><rect x="80" y="107" width="9" height="28" rx="4.5" /></g>
    </svg>
  );
}
