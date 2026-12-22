import { SIMBOLOS, type Simbolo } from "@/datos/simbolos";

// Pasajeros del teleférico, centrados en x.
export function Cholita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-25 62q0-30 25-30t25 30Z" fill="#ff4d9a" /><path d="M-25 62q4-24 18-28l14 28Z" fill="#ffc61a" /><path d="M-13 14q-5 18-3 32M13 14q5 18 3 32" stroke="#1d0f16" strokeWidth="6" strokeLinecap="round" fill="none" /><circle cy="14" r="17" fill="#d08a5c" /><path d="M-13 2a13 16 0 0 1 26 0Z" fill="#4a2616" /><rect x="-22" y="-1" width="44" height="6" rx="3" fill="#4a2616" /><circle cx="-6" cy="15" r="2.200" /><circle cx="6" cy="15" r="2.200" /><path d="M-6 21q6 6 12 0" stroke="#5a1d16" strokeWidth="2.500" fill="none" strokeLinecap="round" /><circle cx="-10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /><circle cx="10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /></g>;
}
export function Dev({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-24 62q0-30 24-30t24 30Z" fill="#2b2f6b" /><circle cy="14" r="17" fill="#e6ab7c" /><path d="M-18 12a18 19 0 0 1 36 0Z" fill="#3ddc4a" /><path d="M-18 12v16M18 12v16" stroke="#3ddc4a" strokeWidth="6" strokeLinecap="round" /><path d="M-17 7H17" stroke="#ff4d9a" strokeWidth="5" strokeDasharray="5 4" /><circle cy="-8" r="5" fill="#ffc61a" /><circle cx="-6" cy="16" r="2.200" /><circle cx="6" cy="16" r="2.200" /><path d="M-5 22q5 5 10 0" stroke="#5a1d16" strokeWidth="2.500" fill="none" strokeLinecap="round" /><rect x="-20" y="44" width="40" height="24" rx="4" fill="#dfe4f2" /><circle cy="55" r="4" fill="#ff5a1f" /></g>;
}
export function Llamita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-15 66V18q0-18 16-18t17 16v50Z" fill="#fff6e6" /><path d="M-11 4l-3-17 9 11ZM8 2l6-15 3 17Z" fill="#fff6e6" /><ellipse cx="4" cy="22" rx="11" ry="9" fill="#ecd3b0" /><path d="M0 21q4 3 8 0" stroke="#4a2616" strokeWidth="2.500" fill="none" strokeLinecap="round" /><circle cx="-5" cy="11" r="2.300" /><circle cx="11" cy="11" r="2.300" /><path d="M-16 44H18" stroke="#ff4d9a" strokeWidth="8" /><path d="M-16 50H18" stroke="#ffc61a" strokeWidth="4" /></g>;
}

/** Cabina vista desde la esquina, colgada de (0, 0): la foto o el símbolo en una ventana y los pasajeros en la otra. */
export function Cabina({ n, tono, foto, simbolo }: { n: number; tono: string; foto?: string; simbolo?: Simbolo }) {
  const [A, B] = [[Cholita, Dev], [Llamita, Cholita], [Dev, Llamita]][n % 3];
  const cara = (color: string, pct: number, con: string) => { const c = `color-mix(in srgb, ${color} ${pct}%, ${con})`; return { fill: c, stroke: c }; };
  return (
    <svg className="cabina" viewBox="-86 -10 172 194" aria-hidden="true">
      <path d="M0 0V48M-26 46Q0 26 26 46" stroke="#1b1430" strokeWidth="7" fill="none" strokeLinecap="round" /><rect x="-20" y="-8" width="40" height="15" rx="7" fill="#1b1430" />
      <g strokeWidth="10" strokeLinejoin="round">
        <path d="M13 66L79 49.5V159.5L13 176Z" style={cara(tono, 76, "#1b1430")} />
        <path d="M13 66L-79 49.5V159.5L13 176Z" style={cara(tono, 100, "#fff")} />
        <path d="M13 66L-79 49.5L-13 35L79 49.5Z" style={cara(tono, 72, "#fff")} />
      </g>
      <path d="M0 50V36" stroke="#1b1430" strokeWidth="7" strokeLinecap="round" />
      <g transform="matrix(1 .1793 0 1 13 66)">
        <svg x="-87" y="7" width="82" height="72" viewBox="0 0 82 72" preserveAspectRatio="none">
          <rect width="82" height="72" fill="#fff" />
          {foto && <image href={foto} width="82" height="72" preserveAspectRatio="xMidYMid slice" />}
          {simbolo && <path d={SIMBOLOS[simbolo]} transform="translate(11 6) scale(.6)" fillRule="evenodd" fill="#1b1430" />}
        </svg>
        <rect x="-87" y="7" width="82" height="72" rx="8" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M-64 104L-54 89L-49 96L-42 86L-35 95L-32 92L-26 104Z" fill="#fff" />
      </g>
      <g transform="matrix(1 -.25 0 1 13 66)">
        <svg x="6" y="7" width="56" height="72" viewBox="0 0 56 72">
          <rect width="56" height="72" fill="#d8f1ff" />
          <g transform="translate(17 24) scale(.72)"><A x={0} /></g><g transform="translate(37 32) scale(.8)"><B x={0} /></g>
          <path d="M4 72L26 0H36L14 72Z" fill="#fff" opacity=".3" />
        </svg>
        <rect x="6" y="7" width="56" height="72" rx="8" fill="none" stroke="#fff" strokeWidth="5" />
      </g>
    </svg>
  );
}
