import { Bloque } from "@/componentes/Bloque";
import { Cubos } from "@/componentes/Cubos";
import { Illimani } from "@/componentes/Illimani";
import { Micro } from "@/componentes/Micro";
import { Tejido } from "@/componentes/Tejido";
import { SIMBOLOS } from "@/datos/simbolos";
import { Vibora } from "@/componentes/Vibora";
import { COMUNIDAD, MEETUP, PARTICIPAR, PREGUNTAS, TEMAS, WHATSAPP, YOUTUBE } from "@/datos/contenido";

const MENU = [["#temas", "Temas"], ["#eventos", "Recorrido"], ["#participa", "Participa"], ["#preguntas", "Preguntas"]];
const Logo = () => (
  <a className="logo" href="#inicio">
    <Bloque simbolo="montana" color="naranja" />
    <span className="logo-aws"><img src="/img/aws.svg" alt="AWS" width={478} height={296} /></span>
    <span>User Group<br />La Paz</span>
  </a>
);

export default function Inicio() {
  const datos = { "@context": "https://schema.org", "@type": "Organization", name: "AWS User Group La Paz", sameAs: [MEETUP, YOUTUBE], foundingDate: "2023-07-18", address: { "@type": "PostalAddress", addressLocality: "La Paz", addressCountry: "BO" } };
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className="cabecera">
        <Logo />
        <nav aria-label="Principal">{MENU.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="boton" href={MEETUP}>Únete</a>
      </header>
      <main id="contenido">
        <section className="portada" id="inicio">
          <Illimani />
          <Cubos />
          <div className="portada-texto">
            <h1>Aquí la nube queda más cerca.</h1>
            <p className="grande">Somos la comunidad de AWS en La Paz, Bolivia. Nos juntamos a aprender, mostrar lo que hacemos y tomar café con marraqueta.</p>
            <div className="acciones"><a className="boton claro" href={MEETUP}>Únete en Meetup</a><a className="boton hueco" href={WHATSAPP}>Únete al WhatsApp</a></div>
          </div>
        </section>
        <Micro />

        <section className="encuentros ancho" id="temas">
          <div>
            <h2>Charlas, talleres y café</h2>
            <p className="grande">Ya somos {COMUNIDAD.miembros} personas: gente que programa, que cuida servidores, que estudia o que recién abre su primera cuenta. Nos vemos en cafés, oficinas y universidades de La Paz, y también en línea.</p>
            <a className="boton" href={`${MEETUP}events/`}>Ver próximas fechas</a>
          </div>
          <ul>{TEMAS.map((t) => <li key={t.tema}><Bloque simbolo={t.simbolo} color={t.color} />{t.tema}</li>)}</ul>
        </section>

        <Vibora />

        <section className="participa" id="participa">
          <h2>Esto lo construimos entre todos</h2>
          {PARTICIPAR.map((p) => <div key={p.titulo} className={`pieza ${p.color}`}><svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[p.simbolo]} fillRule="evenodd" /></svg><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></div>)}
          <p className="participa-pie">¿Tienes una idea o un lugar? Cuéntanos en el <a href={WHATSAPP}>grupo de WhatsApp</a> o por <a href={MEETUP}>Meetup</a>.</p>
        </section>

        <section className="preguntas ancho" id="preguntas">
          <h2>Preguntas de caserito</h2>
          <div>{PREGUNTAS.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</div>
        </section>

        <section className="cierre"><Tejido />
          <div className="cierre-texto">
            <h2>Te guardamos un lugar</h2>
            <p>Únete al grupo y entérate del próximo encuentro.</p>
            <div className="acciones"><a className="boton" href={MEETUP}>Únete en Meetup</a><a className="boton naranja" href={WHATSAPP}>Únete al WhatsApp</a></div>
          </div>
        </section>
      </main>
      <footer className="pie">
        <Logo />
        <nav aria-label="Enlaces">{MENU.map(([h, t]) => <a key={h} href={h}>{t}</a>)}<a href={MEETUP}>Meetup</a><a href={WHATSAPP}>WhatsApp</a><a href={YOUTUBE}>YouTube</a><a href="https://www.meetup.com/aws-girls-bolivia/">AWS Girls Bolivia</a><a href="https://day.awscommunity.org.bo/">AWS Community Day Bolivia</a></nav>
        <p>Comunidad organizada por voluntarios; este sitio no pertenece a Amazon ni lo representa. AWS y Amazon Web Services son marcas de Amazon.com, Inc. o sus afiliadas. El Illimani de esta página está trazado con datos de elevación de <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>.</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}
