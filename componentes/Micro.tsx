"use client";
import { useEffect, useRef, useState } from "react";
import { COLORES, SIMBOLOS, type Color, type Simbolo } from "@/datos/simbolos";
import { sinMovimiento } from "./util";

const GENTE = [["#c98055", "#2a1420", 1], ["#e0a070", "#5a2c1a", 0], ["#b56c45", "#111", 2], ["#d99263", "#3a1c12", 0], ["#c98055", "#1b1020", 1]] as const;
const FRANJA: [Simbolo, Color][] = [["rombo", "rosa"], ["chakana", "amarillo"], ["rombo", "verde"], ["sol", "naranja"], ["rombo", "violeta"], ["chakana", "rosa"], ["rombo", "amarillo"], ["llama", "verde"], ["rombo", "naranja"], ["chakana", "violeta"], ["rombo", "rosa"], ["sol", "amarillo"], ["rombo", "verde"]];

function Rueda({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 292)`}>
      <circle r="45" fill="#15131c" /><g className="rueda"><circle r="26" fill="#dfe4f2" /><circle r="11" fill="#e5322d" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} r="3.4" cx={18 * Math.cos((a * Math.PI) / 180)} cy={18 * Math.sin((a * Math.PI) / 180)} fill="#15131c" />)}</g>
    </g>
  );
}

function DibujoMicro() {
  return (
    <svg viewBox="0 0 780 345" aria-hidden="true">
      <g className="carroceria">
        {/* parrilla del techo con bultos y aguayos */}
        <rect x="120" y="18" width="92" height="46" rx="16" fill="#ff4d9a" /><path d="M120 34H212M120 48H212" stroke="#ffc61a" strokeWidth="6" /><path d="M150 18l16-14 16 14Z" fill="#ff4d9a" />
        <rect x="220" y="28" width="66" height="36" rx="4" fill="#c98a4b" /><path d="M253 28V64M220 46H286" stroke="#8a5a2a" strokeWidth="4" />
        <rect x="294" y="22" width="84" height="42" rx="18" fill="#b266ff" /><path d="M296 38H376M296 50H376" stroke="#3ddc4a" strokeWidth="6" />
        <path d="M100 66V52H440V66" fill="none" stroke="#0b0b0d" strokeWidth="6" /><path d="M170 52V66M240 52V66M310 52V66M380 52V66" stroke="#0b0b0d" strokeWidth="5" />
        {/* cuerpo */}
        <path d="M40 98a34 34 0 0 1 34-34H536q22 0 30 20L596 168H690q42 0 50 38l8 44v34H30V130Z" fill="#1f7ae0" />
        <path d="M40 98a34 34 0 0 1 34-34H536q22 0 30 20L584 134H36Z" fill="#fff" />
        <path d="M596 168H690q42 0 50 38l1 6H606Z" fill="#4b9bf5" />
        <path d="M30 240H746l2 14V262H30Z" fill="#e5322d" />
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
        {/* letrero */}
        <rect x="440" y="38" width="146" height="34" rx="5" fill="#0b0b0d" /><text x="513" y="62" textAnchor="middle" fill="#ffc61a" fontSize="21" fontWeight="700">CEJA · NUBE</text>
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

/** Un micro paceño cruza la calle al llegar a la sección; se lo puede volver a llamar o hacer parar. */
export function Micro() {
  const via = useRef<HTMLDivElement>(null), bus = useRef<HTMLButtonElement>(null), viaje = useRef<Animation | null>(null);
  const [andando, setAndando] = useState(false), [parado, setParado] = useState(false);

  const pasa = () => {
    if (viaje.current?.playState === "running" || sinMovimiento()) return;
    const b = bus.current!, v = via.current!, ancho = v.clientWidth, w = b.offsetWidth;
    setAndando(true);
    const a = b.animate([{ transform: `translateX(${-w - 40}px)` }, { transform: `translateX(${ancho + 60}px)` }], { duration: Math.max(2100, Math.min(3400, (ancho + w) * 1.65)), easing: "cubic-bezier(.3,.12,.72,.9)", fill: "both" });
    viaje.current = a;
    a.onfinish = () => setAndando(false);
  };
  const para = () => {
    const a = viaje.current; if (a?.playState !== "running") return;
    a.pause(); setParado(true);
    setTimeout(() => { setParado(false); a.play(); }, 1300);
  };
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) pasa(); }, { threshold: 0.6 });
    io.observe(via.current!);
    return () => { io.disconnect(); viaje.current?.cancel(); };
  }, []);

  return (
    <div className="calle" ref={via}>
      <button type="button" ref={bus} tabIndex={-1} aria-hidden="true" className={`micro ${andando && !parado ? "andando" : ""}`} onPointerDown={para}>
        <span className={`globo ${parado ? "visible" : ""}`}>¡Esquina, bajo!</span>
        <DibujoMicro /><i className="humo" /><i className="humo dos" /><i className="humo tres" />
      </button>
      <button type="button" className="boton claro llamar" onClick={pasa}>Llamar al micro</button>
    </div>
  );
}
