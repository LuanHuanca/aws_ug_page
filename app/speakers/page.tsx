import type { Metadata } from "next";
import { Faja } from "@/componentes/Faja";
import { Cabecera, Pie } from "@/componentes/Marco";
import { TarjetaPersona } from "@/componentes/Persona";
import { WHATSAPP } from "@/datos/contenido";
import { SPEAKERS } from "@/datos/personas";

const title = "Speakers | AWS User Group La Paz", description = "¿Quieres ser speaker en 2027? Contáctanos y conoce a quienes ya compartieron sus charlas y talleres con la comunidad.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/speakers/" }, openGraph: { title, description, url: "/speakers/", images: ["/og.jpg"] } };

export default function Speakers() {
  return (
    <>
      <Cabecera actual="/speakers/" />
      <main id="contenido" className="pagina-encuentros">
        <section className="encuentros-portada">
          <div className="ancho">
            <h1>¿Quieres ser speaker en 2027?</h1>
            <p className="grande">Un proyecto, un error que te enseñó algo o una demo. No hace falta ser experto: cuéntanos tu idea.</p>
            <a className="boton claro" href={WHATSAPP}>Contáctanos</a>
          </div>
          <Faja />
        </section>
        <section className="ancho personas"><h2>Ya compartieron con la comunidad</h2><ul>{SPEAKERS.map((p, i) => <TarjetaPersona key={p.id} p={p} i={i} />)}</ul></section>
      </main>
      <Pie />
    </>
  );
}
