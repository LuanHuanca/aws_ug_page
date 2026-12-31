import type { Metadata } from "next";
import { Faja } from "@/componentes/Faja";
import { Cabecera, Pie } from "@/componentes/Marco";
import { Tarjetas } from "@/componentes/Tarjetas";
import { MEETUP } from "@/datos/contenido";
import ENCUENTROS from "@/datos/encuentros.json";

const title = "Encuentros | AWS User Group La Paz", description = `Los ${ENCUENTROS.length} encuentros del AWS User Group La Paz desde 2023: cafés, talleres, bootcamps y charlas en línea.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/encuentros/" }, openGraph: { title, description, url: "/encuentros/", images: ["/og.jpg"] } };

export default function Encuentros() {
  return (
    <>
      <Cabecera actual="/encuentros/" />
      <main id="contenido" className="pagina-encuentros">
        <section className="encuentros-portada">
          <div className="ancho">
            <h1>{ENCUENTROS.length} veces que nos juntamos</h1>
            <p className="grande">Cafés, talleres, bootcamps y charlas en línea desde septiembre de 2023. Toca una tarjeta para ver los detalles en Meetup.</p>
            <a className="boton claro" href={`${MEETUP}events/`}>Ver próximas fechas</a>
          </div>
          <Faja />
        </section>
        <div className="ancho"><Tarjetas /></div>
      </main>
      <Pie />
    </>
  );
}
