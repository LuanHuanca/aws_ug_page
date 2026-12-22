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

/** Cabina vista de costado, colgada de (0, 0). Mide 164 × 200. */
export function Cabina({ n, tono }: { n: number; tono: string }) {
  const [A, B] = [[Cholita, Dev], [Llamita, Cholita], [Dev, Llamita]][n % 3];
  return (
    <svg className="cabina" viewBox="-82 -10 164 204" aria-hidden="true">
      <path d="M0 0V44M-34 50Q0 34 34 50" stroke="#1b1430" strokeWidth="8" fill="none" strokeLinecap="round" /><rect x="-22" y="-9" width="44" height="17" rx="8" fill="#1b1430" />
      <rect x="-78" y="48" width="156" height="142" rx="34" fill={tono} /><path d="M-78 146H78V156a34 34 0 0 1-34 34H-44a34 34 0 0 1-34-34Z" fill="#0b0b0d" opacity=".2" />
      <rect x="-66" y="66" width="132" height="78" rx="20" fill="#d8f1ff" />
      <svg x="-66" y="66" width="132" height="78" viewBox="-66 66 132 78"><g transform="translate(0 86)"><A x={-29} /><B x={30} /></g><path d="M-50 144L-14 66H4L-32 144Z" fill="#fff" opacity=".35" /></svg>
      <path d="M0 66V144" stroke="#fff" strokeWidth="4" opacity=".8" /><rect x="-66" y="66" width="132" height="78" rx="20" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M-22 178L-11 160L-5 168L3 156L11 167L15 163L22 178Z" fill="#fff" />
    </svg>
  );
}
