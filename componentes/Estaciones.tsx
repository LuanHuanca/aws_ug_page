// Paradas dibujadas a partir de cada edificio. Lienzo de 240 × 170.
const rejilla = (x: number, y: number, c: number, f: number, dx: number, dy: number, w: number, h: number) =>
  Array.from({ length: c * f }, (_, i) => `M${x + (i % c) * dx} ${y + Math.floor(i / c) * dy}h${w}v${h}h${-w}Z`).join("");

function Persona({ x, y, ropa, k = 1 }: { x: number; y: number; ropa: string; k?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`}><circle cy="-21" r="4" fill="#d08a5c" /><path d="M-5-4v-8q0-5 5-5t5 5v8Z" fill={ropa} /><path d="M-2.5-4V3M2.5-4V3" stroke="#1b1430" strokeWidth="3" /></g>;
}

/** Monoblock Central: torre escalonada color ocre sobre su base de piedra. */
function Umsa() {
  return (
    <>
      <rect width="240" height="170" fill="#4fb4ff" /><path d="M8 58a13 13 0 0 1 24-6 10 10 0 0 1 14 12H10ZM184 40a13 13 0 0 1 24-6 10 10 0 0 1 14 12H186Z" fill="#fff" />
      <path d="M120 4V20" stroke="#1b1430" strokeWidth="2" /><path d="M121 4h15v3.3h-15Z" fill="#e5322d" /><path d="M121 7.3h15v3.3h-15Z" fill="#ffc61a" /><path d="M121 10.600h15v3.3h-15Z" fill="#2f9e44" />
      <path d="M84 30H156V120H84Z" fill="#e8b35a" /><path d="M94 18H146V120H94Z" fill="#f3c66f" /><path d="M94 18h6v102h-6ZM140 18h6v102h-6Z" fill="#cf9440" />
      <path d={rejilla(104, 34, 4, 8, 8.7, 10, 5.6, 5.6)} fill="#3a2a5e" /><path d={rejilla(87, 38, 1, 8, 8, 10, 4.6, 5.6) + rejilla(148.5, 38, 1, 8, 8, 10, 4.6, 5.6)} fill="#3a2a5e" />
      <path d="M104 25h32" stroke="#a5642a" strokeWidth="4" strokeDasharray="4 5.30" />
      <path d="M10 118H230V152H10Z" fill="#cdbb9c" /><path d="M76 108H164V152H76Z" fill="#dccbad" /><path d="M10 118H76M164 118H230M76 108H164" stroke="#8f7c5c" strokeWidth="2.50" />
      <path d="M94 122h52v30H94Z" fill="#3a2a5e" /><path d="M104 122v30M115 122v30M125 122v30M136 122v30" stroke="#dccbad" strokeWidth="3" /><path d={rejilla(20, 126, 4, 1, 13, 1, 8, 16) + rejilla(176, 126, 4, 1, 13, 1, 8, 16)} fill="#7d6a8f" />
      <ellipse cx="120" cy="117" rx="7.50" ry="10" fill="#2456b8" stroke="#fff" strokeWidth="2" /><path d="M115 121l3-6 2 3 3-5 3 8Z" fill="#fff" />
      <rect y="152" width="240" height="18" fill="#b9b2c9" /><path d="M20 170l8-18M66 170l4-18M112 170v-18M158 170l-4-18M206 170l-8-18M0 160H240" stroke="#9489ad" strokeWidth="1.50" />
      <Persona x={52} y={163} ropa="#e5322d" /><Persona x={186} y={165} ropa="#ffc61a" /><Persona x={198} y={163} ropa="#3ddc4a" />
    </>
  );
}

/** Portal curvo de ingreso con la torre de ladrillo detrás. */
function Ucb() {
  return (
    <>
      <rect width="240" height="170" fill="#b8c7ee" /><path d="M160 40a14 14 0 0 1 26-6 11 11 0 0 1 15 13H162Z" fill="#fff" />
      <path d="M66 22L128 10V118H66Z" fill="#a34a44" /><path d="M66 22L128 10v14L66 35Z" fill="#6f2c33" /><path d="M72 21v13M79 20v13M86 18v14M93 17v14M100 15v14M107 14v14M114 13v14M121 11v14" stroke="#c9746a" strokeWidth="2.50" />
      <rect x="52" y="14" width="16" height="104" rx="7" fill="#59657d" /><path d="M56 22h8M56 32h8M56 42h8M56 52h8M56 62h8" stroke="#8fa0bd" strokeWidth="2" />
      <path d={rejilla(76, 42, 5, 5, 10, 11, 5.5, 6)} fill="#ffd98a" /><path d="M150 72H240V120H150Z" fill="#b9574e" /><path d={rejilla(196, 78, 4, 2, 11, 13, 8, 9)} fill="#ffd98a" />
      <path d="M0 118H240V170H0Z" fill="#a9a3b8" /><path d="M140 120H240V126H140ZM132 129H240V135H132ZM124 138H240V144H124Z" fill="#c9c3d4" /><path d="M140 126H240M132 135H240M124 144H240" stroke="#ffc61a" strokeWidth="2" strokeDasharray="8 5" />
      <g stroke="#f4f1ec" strokeWidth="1.80" fill="none"><path d="M30 100V146M37 98V146M44 97V146M51 98V146M58 100V146M28 108H60M28 122H60M28 136H60M158 86V148M166 84V148M174 83V148M182 84V148M190 86V148M156 96H192M156 112H192M156 128H192" /></g>
      <path d="M10 92h14v66H10ZM86 94h15v64H86ZM138 82h16v80h-16ZM214 54h20v116h-20Z" fill="#e6d6c2" /><path d="M20 92h4v66h-4ZM96 94h5v64h-5ZM148 82h6v80h-6ZM226 54h8v116h-8Z" fill="#c4ac93" />
      <path d="M0 74Q120 104 240 22V48Q120 122 0 94Z" fill="#f2e6d6" /><path d="M0 94Q120 122 240 48" stroke="#b89d80" strokeWidth="3" fill="none" />
      <path id="arco-ucb" d="M8 89Q120 113 236 42" fill="none" /><text fill="#a8650f" fontSize="11.50" fontWeight="800" textLength="222" lengthAdjust="spacingAndGlyphs"><textPath href="#arco-ucb">UNIVERSIDAD CATÓLICA BOLIVIANA</textPath></text>
      <circle cx="119" cy="66" r="12" fill="#6d7a63" stroke="#f2e6d6" strokeWidth="2.50" /><path d="M119 58V74M113 63H125" stroke="#f2e6d6" strokeWidth="2.50" />
      <Persona x={62} y={164} ropa="#26304a" k={1.15} /><Persona x={74} y={165} ropa="#ffc61a" k={1.1} /><Persona x={122} y={162} ropa="#19a7b8" k={1.15} />
    </>
  );
}

/** Bloques de ladrillo, fachada blanca en cuadrícula y el jardín con las siglas. */
function Upb() {
  return (
    <>
      <rect width="240" height="170" fill="#9fd4ff" /><path d="M150 26a14 14 0 0 1 26-6 11 11 0 0 1 15 13H152Z" fill="#fff" /><path d="M150 112l22-16 20 9 24-14 24 18v20H150Z" fill="#c9a27c" />
      <path d="M0 34H48V122H0Z" fill="#c4623f" /><path d="M116 34H146V122H116Z" fill="#c4623f" /><path d="M116 34h9v88h-9ZM38 34h10v88H38Z" fill="#9c472c" />
      <path d="M0 44H38M0 54H38M0 64H38M0 74H38M0 84H38M0 94H38M0 104H38M125 44H146M125 54H146M125 64H146M125 74H146M125 84H146M125 94H146" stroke="#a94f32" strokeWidth="1.50" />
      <path d="M48 24H116V122H48Z" fill="#f1efe8" /><path d="M48 24H116V32H48Z" fill="#d5d1c6" /><path d={rejilla(54, 40, 5, 3, 12, 17, 9, 12)} fill="#4a5a80" /><path d={rejilla(54, 40, 5, 3, 12, 17, 9, 4)} fill="#7f93bf" /><path d="M54 94H110V122H54Z" fill="#59657d" /><path d="M68 94V122M82 94V122M96 94V122" stroke="#f1efe8" strokeWidth="3" />
      <path d="M146 70H206V80H146Z" fill="#d5d1c6" /><path d="M150 80V122M168 80V122M186 80V122M203 80V122" stroke="#f1efe8" strokeWidth="4" />
      <path d="M0 122Q120 112 240 124V170H0Z" fill="#4c9a45" /><path d="M0 122Q120 112 240 124" stroke="#2f6e35" strokeWidth="7" fill="none" />
      <path d="M66 132Q134 122 190 134L196 164Q130 156 62 162Z" fill="#8a4a35" />
      <g transform="translate(86 146)"><circle r="12" fill="#2456b8" /><path d="M-7 4Q-6-7 5-6Q-1-3 0 2Q4 3 7-3Q7 7-3 7Q2 4 0 0" fill="#fff" /></g><text x="106" y="156" fill="#fff" fontSize="29" fontWeight="800" textLength="76" lengthAdjust="spacingAndGlyphs">UPB</text>
      <Persona x={216} y={156} ropa="#b266ff" /><Persona x={28} y={156} ropa="#ff5a1f" />
    </>
  );
}

const DIBUJO = { UMSA: Umsa, UCB: Ucb, UPB: Upb };
export function Estacion({ sigla }: { sigla: keyof typeof DIBUJO }) {
  const D = DIBUJO[sigla];
  return <svg className="edificio" viewBox="0 0 240 170" aria-hidden="true"><D /></svg>;
}
