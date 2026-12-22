import { Bloque } from "@/componentes/Bloque";
import { Cubos } from "@/componentes/Cubos";
import { Illimani } from "@/componentes/Illimani";
import { Micro } from "@/componentes/Micro";
import { Parada } from "@/componentes/Parada";
import { Tejido } from "@/componentes/Tejido";
import { Teleferico } from "@/componentes/Teleferico";
import { SIMBOLOS } from "@/datos/simbolos";
import { COMUNIDAD, EVENTOS, MEETUP, PARTICIPAR, PREGUNTAS } from "@/datos/contenido";

const MENU = [["#eventos", "Eventos"], ["#temas", "Temas"], ["#participa", "Participa"], ["#preguntas", "Preguntas"]];
const Logo = () => <a className="logo" href="#inicio"><Bloque simbolo="montana" color="naranja" /><span>AWS User Group<br />La Paz</span></a>;

export default function Inicio() {
  const datos = { "@context": "https://schema.org", "@type": "Organization", name: "AWS User Group La Paz", sameAs: [MEETUP], foundingDate: "2023-07-18", address: { "@type": "PostalAddress", addressLocality: "La Paz", addressCountry: "BO" } };
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className="cabecera">
        <Logo />
        <nav aria-label="Principal">{MENU.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a className="boton" href={MEETUP}>Únete</a>
      </header>
      <main id="contenido">
        <div className="noche" id="inicio">
          <Illimani />
          <section className="portada">
            <Cubos />
            <div className="portada-texto">
              <h1>Aquí la nube queda más cerca.</h1>
              <p className="grande">Somos la comunidad de AWS en La Paz, Bolivia. Nos juntamos a aprender, mostrar lo que hacemos y tomar café con marraqueta.</p>
              <div className="acciones"><a className="boton claro" href={MEETUP}>Únete en Meetup</a><a className="boton hueco" href="#eventos">Ver el próximo encuentro</a></div>
            </div>
          </section>
          <section className="somos ancho">
            <p>Desde {COMUNIDAD.desde} ya somos <mark>{COMUNIDAD.miembros} personas</mark>: quienes escriben código, quienes cuidan servidores, quienes estudian y quienes recién abren su primera cuenta.</p>
          </section>
        </div>

        <section className="eventos" id="eventos"><div className="ancho"><Parada /></div><Micro /></section>

        <Teleferico />

        <section className="recorrido ancho">
          <h2>Por dónde ya pasamos</h2>
          <ol>
            {EVENTOS.slice(1).map((e) => (
              <li key={e.url}><Bloque simbolo={e.simbolo} color={e.color} />
                <div><h3><a href={e.url}>{e.titulo}</a></h3><p>{e.fecha}. {e.lugar}.</p></div>
                <ul>{e.charlas.map((c) => <li key={c.titulo}>{c.titulo}{c.persona && <span>{c.persona}</span>}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="participa" id="participa">
          <h2>Esto lo construimos entre todos</h2>
          {PARTICIPAR.map((p) => <div key={p.titulo} className={`pieza ${p.color}`}><svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[p.simbolo]} fillRule="evenodd" /></svg><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></div>)}
          <p className="participa-pie">¿Tienes una idea o un lugar? <a href={MEETUP}>Escríbele al equipo por Meetup</a>.</p>
        </section>

        <section className="preguntas ancho" id="preguntas">
          <h2>Preguntas de caserito</h2>
          <div>{PREGUNTAS.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</div>
        </section>

        <section className="cierre"><Tejido />
          <div className="cierre-texto"><Bloque simbolo="montana" color="naranja" /><div><h2>Falta tu bloque.</h2><a className="boton" href={MEETUP}>Únete en Meetup</a></div></div>
        </section>
      </main>
      <footer className="pie">
        <Logo />
        <nav aria-label="Enlaces">{MENU.map(([h, t]) => <a key={h} href={h}>{t}</a>)}<a href={MEETUP}>Meetup</a><a href="https://www.meetup.com/aws-girls-bolivia/">AWS Girls Bolivia</a><a href="https://day.awscommunity.org.bo/">AWS Community Day Bolivia</a></nav>
        <p>Comunidad organizada por voluntarios; este sitio no pertenece a Amazon ni lo representa. AWS y Amazon Web Services son marcas de Amazon.com, Inc. o sus afiliadas. El Illimani de esta página está trazado con datos de elevación de <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>.</p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}
