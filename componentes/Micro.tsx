import { COLORES, SIMBOLOS, type Color, type Simbolo } from "@/datos/simbolos";

const GENTE = [["#c98055", "#2a1420", 1], ["#e0a070", "#5a2c1a", 0], ["#b56c45", "#111", 2], ["#d99263", "#3a1c12", 0], ["#c98055", "#1b1020", 1]] as const;
const FRANJA: [Simbolo, Color][] = [["rombo", "rosa"], ["chakana", "amarillo"], ["rombo", "verde"], ["sol", "naranja"], ["rombo", "violeta"], ["chakana", "rosa"], ["rombo", "amarillo"], ["llama", "verde"], ["rombo", "naranja"], ["chakana", "violeta"], ["rombo", "rosa"], ["sol", "amarillo"], ["rombo", "verde"]];

function Rueda({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 292)`}>
      <circle r="45" fill="#15131c" /><g className="rueda"><circle r="26" fill="#dfe4f2" /><circle r="11" fill="#1f7ae0" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} r="3.4" cx={18 * Math.cos((a * Math.PI) / 180)} cy={18 * Math.sin((a * Math.PI) / 180)} fill="#15131c" />)}</g>
    </g>
  );
}

function DibujoMicro() {
  return (
    <svg viewBox="0 0 780 345" aria-hidden="true">
      <g className="carroceria">
        {/* bulto y letrero del techo */}
        <rect x="66" y="26" width="58" height="38" rx="14" fill="#ff4d9a" /><path d="M66 38H124M66 50H124" stroke="#ffc61a" strokeWidth="5" />
        <path d="M150 48V66M480 48V66" stroke="#0b0b0d" strokeWidth="6" /><rect x="132" y="2" width="372" height="52" rx="6" fill="#0b0b0d" /><text x="318" y="42" textAnchor="middle" fill="#ffc61a" fontSize="38" fontWeight="700" textLength="340" lengthAdjust="spacingAndGlyphs">CAMINO A LA NUBE</text>
        {/* cuerpo */}
        <path d="M40 98a34 34 0 0 1 34-34H536q22 0 30 20L596 168H690q42 0 50 38l8 44v34H30V130Z" fill="#1f7ae0" />
        <path d="M40 98a34 34 0 0 1 34-34H536q22 0 30 20L584 134H36Z" fill="#3d92f2" />
        <path d="M596 168H690q42 0 50 38l1 6H606Z" fill="#3d92f2" />
        <path d="M30 240H746l2 14V262H30Z" fill="#1459b0" />
        {/* ventanas con pasajeros */}
        {GENTE.map(([piel, pelo, tipo], i) => { const x = 62 + i * 84; return (
          <g key={i}>
            <rect x={x} y="88" width="72" height="66" rx="9" fill="#17233f" />
            <g className="pasajero" style={{ animationDelay: `${i * -0.13}s` }}>
              <path d={`M${x + 14} 154q0-22 22-22t22 22Z`} fill={["#ffc61a", "#3ddc4a", "#ff4d9a", "#ff5a1f", "#b266ff"][i]} />
              <circle cx={x + 36} cy="118" r="15" fill={piel} />
              {tipo === 1 ? <><path d={`M${x + 21} 116v24M${x + 51} 116v24`} stroke={pelo} strokeWidth="6" strokeLinecap="round" /><path d={`M${x + 24} 106a12 13 0 0 1 24 0Z`} fill="#4a2616" /><rect x={x + 17} y="104" width="38" height="5" rx="2.5" fill="#4a2616" /></>
                : tipo === 2 ? <><path d={`M${x + 20} 112a16 17 0 0 1 32 0Z`} fill="#ff5a1f" /><path d={`M${x + 20} 111v18M${x + 52} 111v18`} stroke="#ff5a1f" strokeWidth="5" strokeLinecap="round" /><circle cx={x + 36} cy="94" r="4" fill="#ffc61a" /></>
                : <path d={`M${x + 21} 117a15 16 0 0 1 30 0q-12-8-30 0Z`} fill={pelo} />}
              <circle cx={x + 31} cy="119" r="1.9" /><circle cx={x + 42} cy="119" r="1.9" /><path d={`M${x + 32} 125q4.500 4 9 0`} fill="none" stroke="#5a1d16" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>); })}
        {/* puerta, parabrisas y chofer */}
        <path d="M490 88H538q9 0 12 9L572 160V154H490Z" fill="#17233f" /><path d="M548 90L578 168H594L566 86Z" fill="#9fd4ff" />
        <circle cx="524" cy="122" r="14" fill="#d99263" /><path d="M509 117a15 15 0 0 1 30-2l9 3v4H509Z" fill="#0b0b0d" /><path d="M502 154q2-18 22-18 17 0 20 18Z" fill="#e5322d" /><path d="M556 134l-10 22" stroke="#0b0b0d" strokeWidth="5" strokeLinecap="round" />
        <rect x="488" y="168" width="70" height="104" rx="7" fill="#1766c4" /><rect x="498" y="178" width="50" height="44" rx="5" fill="#17233f" />
        {/* faja de aguayo */}
        {FRANJA.map(([s, c], i) => <g key={i} transform={`translate(${46 + i * 33} 180)`}><rect width="33" height="33" fill={COLORES[c]} /><path d={SIMBOLOS[s]} transform="translate(4.500 4.500) scale(.24)" fill="#0b0b0d" fillRule="evenodd" /></g>)}
        {/* bandera de Bolivia en la trompa: ondea hacia atrás */}
        <path d="M722 182V48" stroke="#0b0b0d" strokeWidth="6" strokeLinecap="round" />
        <g className="bandera"><path d="M720 52q-26-12-50 0t-50 0V74q26 12 50 0t50 0Z" fill="#d52b1e" /><path d="M720 74q-26-12-50 0t-50 0V96q26 12 50 0t50 0Z" fill="#f9e300" /><path d="M720 96q-26-12-50 0t-50 0V118q26 12 50 0t50 0Z" fill="#007934" /><path d="M720 52q-26-12-50 0t-50 0V118q26 12 50 0t50 0Z" fill="none" stroke="#0b0b0d" strokeWidth="3" /></g>
        {/* trompa */}
        <path d="M628 186H706M624 200H716M622 214H722" stroke="#1766c4" strokeWidth="6" strokeLinecap="round" />
        <circle cx="728" cy="226" r="15" fill="#fff3b8" stroke="#dfe4f2" strokeWidth="6" /><rect x="700" y="262" width="66" height="16" rx="8" fill="#dfe4f2" /><rect x="14" y="262" width="60" height="16" rx="8" fill="#dfe4f2" />
        <path d="M600 160v-26h16" fill="none" stroke="#0b0b0d" strokeWidth="5" /><rect x="610" y="124" width="12" height="26" rx="4" fill="#0b0b0d" />
        <path d="M112 284a58 58 0 0 1 116 0ZM552 284a58 58 0 0 1 116 0Z" fill="#0e3f80" />
        <rect x="30" y="208" width="10" height="24" rx="3" fill="#ff5a1f" />
      </g>
      <Rueda x={170} /><Rueda x={610} />
    </svg>
  );
}

/** Franja con el micro cruzando sin parar. Al pasar el mouse por encima, frena. */
export function Micro() {
  return (
    <div className="calle" aria-hidden="true">
      <div className="micro"><span className="globo">¡Esquina, bajo!</span><DibujoMicro /><i className="humo" /><i className="humo dos" /></div>
    </div>
  );
}
