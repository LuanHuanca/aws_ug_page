import { Carrusel } from "@/componentes/Carrusel";
import { MEETUP } from "@/datos/contenido";
import { LIDERES } from "@/datos/personas";
import { COLORES, SIMBOLOS, type Simbolo } from "@/datos/simbolos";

const TONOS = [COLORES.naranja, COLORES.amarillo, COLORES.rosa, "#6fdc00", "#2b83ff"];
const FONDOS: Simbolo[] = ["cabina", "chakana", "montana", "marraqueta", "rombo"];
const CUADROS: [x: number, y: number, color: string, simbolo?: Simbolo][] = [
  [400, 44, COLORES.naranja], [444, 0, COLORES.naranja, "chakana"], [488, 44, COLORES.amarillo, "marraqueta"], [532, 0, COLORES.rosa, "montana"],
  [576, 44, "#6fdc00", "cabina"], [620, 0, COLORES.verde], [620, 44, COLORES.verde], [664, 88, "#5b9bff", "nube"], [708, 44, "#5b9bff"], [752, 0, "#5b9bff", "rombo"],
];
const REDES = {
  linkedin: ["LinkedIn", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.8h4V21H3ZM9.5 9.8h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.6 0 4.5 2.2 4.5 5.4V21h-4v-5.5c0-1.5-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7V21h-4Z"],
  github: ["GitHub", "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"],
} as const;

const Cabina = () => <path d="M-1.5 -2H1.5V13H9a6 6 0 0 1 6 6V32a6 6 0 0 1-6 6H-9a6 6 0 0 1-6-6V19a6 6 0 0 1 6-6H-1.5ZM-10 18V28H-2V18ZM2 18V28H10V18Z" fillRule="evenodd" />;

/** Quienes lideran el grupo. «Ver perfil» abre su texto y sus charlas dentro de la misma tarjeta; toda la tarjeta se puede tocar. */
export const Lideres = () => (
  <section className="lideres" id="lideres">
    <div className="ancho">
      <div className="lideres-titulo">
        <div><p>AWS User Group La Paz</p><h2>Detrás de la comunidad</h2></div>
        <svg viewBox="0 0 796 134" aria-hidden="true">
          {CUADROS.map(([x, y, color, simbolo]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><rect width="44.5" height="44.5" fill={color} />{simbolo && <path transform="translate(8 8) scale(.28)" d={SIMBOLOS[simbolo]} fillRule="evenodd" />}</g>)}
          <path className="lideres-cable" d="M0 92L796 32" />
          <g className="lideres-cabina"><Cabina /></g><g className="lideres-cabina"><Cabina /></g>
        </svg>
      </div>
      <Carrusel nombres={LIDERES.map((p) => p.nombre)} tonos={TONOS}>{LIDERES.map((p, i) => (
        <li key={p.id} style={{ "--tono": TONOS[i % TONOS.length] } as React.CSSProperties}>
          <div className="lider-foto"><span>Líder {String(i + 1).padStart(2, "0")}</span><svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[FONDOS[i % FONDOS.length]]} fillRule="evenodd" /></svg><img src={`/img/retratos/${p.id}.webp`} alt={`Foto de ${p.nombre}`} width={440} height={440} loading="lazy" decoding="async" /></div>
          <div className="lider-texto">
            <h3>{p.nombre}</h3>
            <p>{p.corto ?? p.cargo}</p>
          </div>
          <details name="lider">
            <summary aria-label={`Perfil de ${p.nombre}`}><span /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12H20M13 5L20 12L13 19" /></svg></summary>
            <div className="lider-perfil">
              <strong>{p.nombre}</strong>
              {p.cargo && <p>{p.cargo}</p>}
              {p.texto && <p>{p.texto}</p>}
              {p.charlas.length > 0 && <><b>Sus charlas</b><ul>{p.charlas.map(([t, id]) => <li key={t}><a href={`${MEETUP}events/${id}/`}>{t}</a></li>)}</ul></>}
              {p.redes && <div className="lider-redes">{(["linkedin", "github"] as const).map((r) => p.redes?.[r] && <a key={r} href={p.redes[r]} aria-label={`${REDES[r][0]} de ${p.nombre}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={REDES[r][1]} /></svg>{REDES[r][0]}</a>)}</div>}
            </div>
          </details>
        </li>
      ))}</Carrusel>
    </div>
  </section>
);
