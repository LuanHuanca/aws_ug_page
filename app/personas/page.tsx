import type { Metadata } from "next";
import { Faja } from "@/componentes/Faja";
import { Cabecera, Pie } from "@/componentes/Marco";
import { MEETUP, WHATSAPP } from "@/datos/contenido";
import { LIDERES, SPEAKERS, type Persona } from "@/datos/personas";
import { COLORES, SIMBOLOS, type Simbolo } from "@/datos/simbolos";

const title = "Personas | AWS User Group La Paz", description = "Quienes lideran el AWS User Group La Paz y quienes compartieron sus charlas, talleres y bootcamps con la comunidad.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/personas/" }, openGraph: { title, description, url: "/personas/", images: ["/og.jpg"] } };
const TONOS = [COLORES.naranja, COLORES.amarillo, COLORES.rosa, COLORES.verde, "#5b9bff", COLORES.violeta];
const FIGURAS = Object.keys(SIMBOLOS) as Simbolo[];

const Tarjeta = ({ p, i }: { p: Persona; i: number }) => (
  <li style={{ "--tono": TONOS[i % TONOS.length] } as React.CSSProperties}>
    <div className="persona-foto">
      {p.sinFoto ? <svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[FIGURAS[(i * 5) % FIGURAS.length]]} fillRule="evenodd" /></svg>
        : <img src={`/img/personas/${p.id}.webp`} alt={`Foto de ${p.nombre}`} width={256} height={256} loading={p === LIDERES[0] ? "eager" : "lazy"} decoding="async" />}
    </div>
    <div className="persona-texto">
      <h3>{p.nombre}</h3>
      {p.cargo && <p className="persona-cargo">{p.cargo}</p>}
      {p.texto && <p>{p.texto}</p>}
      {p.charlas.length > 0 && <ul aria-label={`Charlas de ${p.nombre}`}>{p.charlas.map(([t, id]) => <li key={t}><a href={`${MEETUP}events/${id}/`}>{t}</a></li>)}</ul>}
    </div>
  </li>
);

export default function Personas() {
  return (
    <>
      <Cabecera />
      <main id="contenido" className="pagina-encuentros">
        <section className="encuentros-portada">
          <div className="ancho">
            <h1>La comunidad tiene cara</h1>
            <p className="grande">Estas personas lideran el grupo o subieron a compartir lo que saben. Toca una charla para verla en Meetup.</p>
            <a className="boton claro" href={WHATSAPP}>Quiero dar una charla</a>
          </div>
          <Faja />
        </section>
        <section className="ancho personas"><h2>Quienes lideran</h2><ul className="lideres">{LIDERES.map((p, i) => <Tarjeta key={p.id} p={p} i={i} />)}</ul></section>
        <section className="ancho personas"><h2>Speakers</h2><ul>{SPEAKERS.map((p, i) => <Tarjeta key={p.id} p={p} i={i + 2} />)}</ul></section>
      </main>
      <Pie />
    </>
  );
}
