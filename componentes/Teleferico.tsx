"use client";
import { useEffect, useRef, useState } from "react";
import { LINEAS } from "@/datos/contenido";
import { Bloque } from "./Bloque";
import { bucleVisible, sinMovimiento } from "./util";

const ADELANTE = "M-260 250Q470 470 1130 236Q1420 330 1860 262", ATRAS = "M1760 150Q1080 420 372 292Q120 350 -170 268";
const SALUDOS = ["¡Buenas!", "¡Qué vista!", "¿Vas al meetup?", "¡Sube, hay lugar!", "¡Hola, caserita!"];
// Vía 0: la del fondo. Vía 1: la cercana. El orden coincide con el del SVG.
const FONDO = [0.05, 0.25, 0.45, 0.65, 0.85].map((t) => ({ via: 0, t })), CERCA = [0.04, 0.29, 0.54, 0.79].map((t) => ({ via: 1, t }));
const CABINAS = [...FONDO, ...CERCA];

function Cholita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-25 62q0-30 25-30t25 30Z" fill="#ff4d9a" /><path d="M-25 62q4-24 18-28l14 28Z" fill="#ffc61a" /><path d="M-13 14q-5 18-3 32M13 14q5 18 3 32" stroke="#1d0f16" strokeWidth="6" strokeLinecap="round" fill="none" /><circle cy="14" r="17" fill="#d08a5c" /><path d="M-13 2a13 16 0 0 1 26 0Z" fill="#4a2616" /><rect x="-22" y="-1" width="44" height="6" rx="3" fill="#4a2616" /><circle cx="-6" cy="15" r="2.200" /><circle cx="6" cy="15" r="2.200" /><path d="M-6 21q6 6 12 0" stroke="#5a1d16" strokeWidth="2.500" fill="none" strokeLinecap="round" /><circle cx="-10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /><circle cx="10" cy="20" r="3" fill="#ff7a6b" opacity=".6" /></g>;
}
function Dev({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-24 62q0-30 24-30t24 30Z" fill="#2b2f6b" /><circle cy="14" r="17" fill="#e6ab7c" /><path d="M-18 12a18 19 0 0 1 36 0Z" fill="#3ddc4a" /><path d="M-18 12v16M18 12v16" stroke="#3ddc4a" strokeWidth="6" strokeLinecap="round" /><path d="M-17 7H17" stroke="#ff4d9a" strokeWidth="5" strokeDasharray="5 4" /><circle cy="-8" r="5" fill="#ffc61a" /><circle cx="-6" cy="16" r="2.200" /><circle cx="6" cy="16" r="2.200" /><path d="M-5 22q5 5 10 0" stroke="#5a1d16" strokeWidth="2.500" fill="none" strokeLinecap="round" /><rect x="-20" y="44" width="40" height="24" rx="4" fill="#dfe4f2" /><circle cy="55" r="4" fill="#ff5a1f" /></g>;
}
function Llamita({ x }: { x: number }) {
  return <g transform={`translate(${x} 0)`}><path d="M-15 66V18q0-18 16-18t17 16v50Z" fill="#fff6e6" /><path d="M-11 4l-3-17 9 11ZM8 2l6-15 3 17Z" fill="#fff6e6" /><ellipse cx="4" cy="22" rx="11" ry="9" fill="#ecd3b0" /><path d="M0 21q4 3 8 0" stroke="#4a2616" strokeWidth="2.500" fill="none" strokeLinecap="round" /><circle cx="-5" cy="11" r="2.300" /><circle cx="11" cy="11" r="2.300" /><path d="M-16 44H18" stroke="#ff4d9a" strokeWidth="8" /><path d="M-16 50H18" stroke="#ffc61a" strokeWidth="4" /></g>;
}

function Cabina({ n }: { n: number }) {
  const [A, B] = [[Cholita, Dev], [Llamita, Cholita], [Dev, Llamita]][n % 3];
  return (
    <>
      <path d="M0 0V44M-34 50Q0 34 34 50" stroke="#3a3350" strokeWidth="8" fill="none" strokeLinecap="round" /><rect x="-22" y="-9" width="44" height="17" rx="8" fill="#3a3350" />
      <rect x="-78" y="48" width="156" height="142" rx="34" className="tinte" /><path d="M-78 146H78V156a34 34 0 0 1-34 34H-44a34 34 0 0 1-34-34Z" fill="#0b0b0d" opacity=".2" />
      <rect x="-66" y="66" width="132" height="78" rx="20" fill="#d8f1ff" />
      <svg x="-66" y="66" width="132" height="78" viewBox="-66 66 132 78"><g transform="translate(0 86)"><A x={-29} /><B x={30} /></g><path d="M-50 144L-14 66H4L-32 144Z" fill="#fff" opacity=".35" /></svg>
      <path d="M0 66V144" stroke="#fff" strokeWidth="4" opacity=".8" /><rect x="-66" y="66" width="132" height="78" rx="20" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M-22 176L-11 158L-5 166L3 154L11 165L15 161L22 176Z" fill="#fff" />
    </>
  );
}

export function Teleferico() {
  const [sel, setSel] = useState(0), l = LINEAS[sel];
  const svg = useRef<SVGSVGElement>(null), botones = useRef<(HTMLButtonElement | null)[]>([]), empuje = useRef(0);

  useEffect(() => {
    const s = svg.current!, quieto = sinMovimiento();
    const vias = [...s.querySelectorAll<SVGPathElement>("[data-via]")];
    // Se muestrea la curva una sola vez: consultar getPointAtLength en cada cuadro es caro.
    const pts = vias.map((v) => { const L = v.getTotalLength(); return Array.from({ length: 241 }, (_, i) => { const p = v.getPointAtLength((L * i) / 240); return [p.x, p.y]; }); });
    const cs = [...s.querySelectorAll<SVGGElement>("[data-cabina]")].map((el, i) => ({ el, cuerpo: el.firstElementChild as SVGGElement, globo: el.lastElementChild as SVGGElement, ...CABINAS[i], ang: 0, vel: 0 }));
    const pinta = (c: (typeof cs)[number]) => { const q = c.t * 240, i = Math.min(239, q | 0), a = pts[c.via][i], b = pts[c.via][i + 1], f = q - i, k = c.via ? 1.12 : 0.52; c.el.setAttribute("transform", `translate(${(a[0] + (b[0] - a[0]) * f).toFixed(1)} ${(a[1] + (b[1] - a[1]) * f).toFixed(1)}) scale(${k})`); c.cuerpo.setAttribute("transform", `rotate(${c.ang.toFixed(2)})`); };
    cs.forEach(pinta);
    const quitar = cs.map((c, i) => {
      let reloj: ReturnType<typeof setTimeout>;
      const mece = (e: PointerEvent) => { c.vel += Math.max(-45, Math.min(45, (e.movementX || 6) * 5)); };
      const saluda = () => { c.vel += 70; c.globo.classList.add("visible"); clearTimeout(reloj); reloj = setTimeout(() => c.globo.classList.remove("visible"), 1800); };
      c.el.addEventListener("pointerenter", mece); c.el.addEventListener("click", saluda);
      return () => { clearTimeout(reloj); c.el.removeEventListener("pointerenter", mece); c.el.removeEventListener("click", saluda); };
    });
    const para = quieto ? () => {} : bucleVisible(s, (dt, t) => {
      empuje.current *= Math.exp(-1.7 * dt);
      cs.forEach((c, i) => { c.t = (c.t + dt * (c.via ? 0.019 : 0.014) * (1 + empuje.current)) % 1; c.vel += (-c.ang * 9 + Math.sin(t * 1.1 + i) * 5 - empuje.current * 9) * dt; c.vel *= Math.exp(-0.9 * dt); c.ang += c.vel * dt; pinta(c); });
    });
    return () => { para(); quitar.forEach((q) => q()); };
  }, []);

  const elige = (i: number) => { if (i !== sel) { setSel(i); empuje.current = 5; } };
  const tecla = (e: React.KeyboardEvent) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (sel + d + LINEAS.length) % LINEAS.length; elige(n); botones.current[n]?.focus(); };

  return (
    <section className="teleferico" id="temas" style={{ "--linea": l.tono } as React.CSSProperties}>
      <div className="ancho tele-texto">
        <div>
          <h2>¿Qué línea tomas hoy?</h2>
          <p className="grande">Cada línea del teleférico es un tema. Elige una y mira por dónde va.</p>
          <div className="lineas" role="tablist" aria-label="Temas del grupo" onKeyDown={tecla}>
            {LINEAS.map((x, i) => (
              <button key={x.id} ref={(n) => { botones.current[i] = n; }} type="button" role="tab" id={`linea-${x.id}`} aria-selected={i === sel} aria-controls="linea-panel" tabIndex={i === sel ? 0 : -1} onClick={() => elige(i)}>
                <Bloque simbolo={x.simbolo} tono={x.tono} />{x.tema}
              </button>
            ))}
          </div>
        </div>
        <div className="boleto" role="tabpanel" id="linea-panel" aria-labelledby={`linea-${l.id}`}>
          <div className="boleto-cinta">{l.linea}</div>
          <div className="boleto-cuerpo" key={l.id}>
            <h3>{l.tema}</h3><p>{l.texto}</p>
            <p className="boleto-charla">{l.charla ? <>Ya pasó por aquí: <strong>{l.charla.titulo}</strong>{l.charla.persona && `, con ${l.charla.persona}`}.</> : <>Esta línea busca conductor. <strong>¿Te animas a dar la charla?</strong></>}</p>
          </div>
        </div>
      </div>
      <div className="escena">
        <picture>
          <source type="image/avif" srcSet="/img/la-paz-1200.avif 1200w, /img/la-paz-2400.avif 2400w" sizes="(max-width: 700px) 900px, 100vw" />
          <img src="/img/la-paz-1200.webp" srcSet="/img/la-paz-1200.webp 1200w, /img/la-paz-2400.webp 2400w" sizes="(max-width: 700px) 900px, 100vw" width={2400} height={1350} alt="Ilustración de La Paz: laderas llenas de casas de ladrillo con el Illimani nevado al fondo" loading="lazy" decoding="async" />
        </picture>
        <svg ref={svg} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M362 292H382L390 640H354Z" fill="#cfd6ee" /><path d="M374 292H382L390 640H376Z" fill="#8d95bd" /><rect x="330" y="282" width="84" height="12" rx="6" fill="#3a3350" />
          <path d={ATRAS} data-via="" className="cable fino" />
          {FONDO.map((_, i) => <g key={i} data-cabina="" className="cabina"><g><Cabina n={i + 1} /></g><g className="saludo"><rect x="-120" y="-88" width="240" height="60" rx="14" /><text y="-49" textAnchor="middle">{SALUDOS[(i + 2) % 5]}</text></g></g>)}
          <path d="M1112 240H1148L1166 900H1094Z" fill="#eef1fb" /><path d="M1132 240H1148L1166 900H1136Z" fill="#a9b0d3" /><rect x="1062" y="222" width="136" height="20" rx="10" fill="#3a3350" />
          <path d={ADELANTE} data-via="" className="cable" />
          {CERCA.map((_, i) => <g key={i} data-cabina="" className="cabina"><g><Cabina n={i} /></g><g className="saludo"><rect x="-120" y="-88" width="240" height="60" rx="14" /><text y="-49" textAnchor="middle">{SALUDOS[i]}</text></g></g>)}
        </svg>
      </div>
    </section>
  );
}
