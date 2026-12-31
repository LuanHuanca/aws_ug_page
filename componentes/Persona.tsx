import { MEETUP } from "@/datos/contenido";
import type { Persona } from "@/datos/personas";
import { COLORES, SIMBOLOS, type Simbolo } from "@/datos/simbolos";

const TONOS = [COLORES.naranja, COLORES.amarillo, COLORES.rosa, COLORES.verde, "#5b9bff", COLORES.violeta];
const FIGURAS = Object.keys(SIMBOLOS) as Simbolo[];

/** Tarjeta de una persona. `breve` muestra solo quién es; sin él, también enlaza sus charlas. */
export const TarjetaPersona = ({ p, i, breve }: { p: Persona; i: number; breve?: boolean }) => (
  <li style={{ "--tono": TONOS[i % TONOS.length] } as React.CSSProperties}>
    <div className="persona-foto">
      {p.sinFoto ? <svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[FIGURAS[(i * 5) % FIGURAS.length]]} fillRule="evenodd" /></svg>
        : <img src={`/img/personas/${p.id}.webp`} alt={`Foto de ${p.nombre}`} width={256} height={256} loading="lazy" decoding="async" />}
    </div>
    <div className="persona-texto">
      <h3>{p.nombre}</h3>
      {p.cargo && <p className="persona-cargo">{p.cargo}</p>}
      {p.texto && <p>{p.texto}</p>}
      {!breve && p.charlas.length > 0 && <ul aria-label={`Charlas de ${p.nombre}`}>{p.charlas.map(([t, id]) => <li key={t}><a href={`${MEETUP}events/${id}/`}>{t}</a></li>)}</ul>}
    </div>
  </li>
);
