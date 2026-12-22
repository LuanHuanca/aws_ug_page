import type { Metadata } from "next";
import { Cabecera, Pie } from "@/componentes/Marco";
import { Tarjetas } from "@/componentes/Tarjetas";
import { MEETUP } from "@/datos/contenido";
import ENCUENTROS from "@/datos/encuentros.json";
import { COLORES, SIMBOLOS } from "@/datos/simbolos";

const title = "Encuentros | AWS User Group La Paz", description = `Los ${ENCUENTROS.length} encuentros del AWS User Group La Paz desde 2023: cafés, talleres, bootcamps y charlas en línea.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/encuentros/" }, openGraph: { title, description, url: "/encuentros/", images: ["/og.jpg"] } };
const FAJA = Object.values(SIMBOLOS), TONOS = Object.values(COLORES);

export default function Encuentros() {
  return (
    <>
      <Cabecera />
      <main id="contenido" className="pagina-encuentros">
        <section className="encuentros-portada">
          <div className="ancho">
            <h1>{ENCUENTROS.length} veces que nos juntamos</h1>
            <p className="grande">Cafés, talleres, bootcamps y charlas en línea desde septiembre de 2023. Toca una tarjeta para ver los detalles en Meetup.</p>
            <a className="boton claro" href={`${MEETUP}events/`}>Ver próximas fechas</a>
          </div>
          <svg className="faja" viewBox="0 0 2400 60" preserveAspectRatio="xMinYMid slice" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${i * 60} 0)`}><rect width="60" height="60" fill={TONOS[(i * 3) % TONOS.length]} /><path transform="translate(10 10) scale(.4)" d={FAJA[(i * 5) % FAJA.length]} fillRule="evenodd" /></g>)}</svg>
        </section>
        <div className="ancho"><Tarjetas /></div>
      </main>
      <Pie />
    </>
  );
}
