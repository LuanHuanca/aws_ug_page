import { Bloque } from "@/componentes/Bloque";
import { Cubos } from "@/componentes/Cubos";
import { Galeria } from "@/componentes/Galeria";
import { Illimani } from "@/componentes/Illimani";
import { Micro } from "@/componentes/Micro";
import { Parada } from "@/componentes/Parada";
import { Tejido } from "@/componentes/Tejido";
import { Teleferico } from "@/componentes/Teleferico";
import ENCUENTROS from "@/datos/encuentros.json";
import { SIMBOLOS } from "@/datos/simbolos";
import { COMUNIDAD, MEETUP, PARTICIPAR, PREGUNTAS, WHATSAPP, YOUTUBE } from "@/datos/contenido";

const MENU = [["#eventos", "Eventos"], ["#temas", "Temas"], ["#participa", "Participa"], ["#preguntas", "Preguntas"]];
const Logo = () => (
  <a className="logo" href="#inicio">
    <Bloque simbolo="montana" color="naranja" />
    <span className="logo-aws"><img src="/img/aws.svg" alt="AWS" width={478} height={296} /></span>
    <span>User Group<br />La Paz</span>
  </a>
);
const DIA = new Intl.DateTimeFormat("es-BO", { day: "numeric", month: "long", timeZone: "UTC" });
const enlace = (id: string) => `${MEETUP}events/${id}/`;
const ANIOS = [...new Set(ENCUENTROS.map((e) => e.fecha.slice(0, 4)))];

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
        <div className="noche" id="inicio">
          <Illimani />
          <section className="portada">
            <Cubos />
            <div className="portada-texto">
              <h1>Aquí la nube queda más cerca.</h1>
              <p className="grande">Somos la comunidad de AWS en La Paz, Bolivia. Nos juntamos a aprender, mostrar lo que hacemos y tomar café con marraqueta.</p>
              <div className="acciones"><a className="boton claro" href={MEETUP}>Únete en Meetup</a><a className="boton hueco" href={WHATSAPP}>Únete al WhatsApp</a></div>
            </div>
          </section>
          <section className="somos ancho">
            <p>Desde {COMUNIDAD.desde} ya somos <mark>{COMUNIDAD.miembros} personas</mark>: quienes escriben código, quienes cuidan servidores, quienes estudian y quienes recién abren su primera cuenta.</p>
          </section>
        </div>

        <section className="eventos" id="eventos"><div className="ancho"><Parada /></div><Micro /></section>

        <Teleferico />

        <section className="recorrido" id="recorrido">
          <div className="ancho recorrido-titulo">
            <h2>{ENCUENTROS.length} encuentros y contando</h2>
            <p className="grande">Cafés, talleres, bootcamps y charlas en línea. Desliza para ver algunos.</p>
          </div>
          <Galeria>
            {ENCUENTROS.filter((e) => e.afiche).map((e) => (
              <li key={e.id}><a href={enlace(e.id)} draggable={false}>
                <img src={`/img/encuentros/${e.id}.webp`} alt="" width={880} height={495} loading="lazy" decoding="async" draggable={false} />
                <h3>{e.titulo}</h3><p>{DIA.format(new Date(e.fecha))} de {e.fecha.slice(0, 4)}. {e.lugar}</p>
              </a></li>
            ))}
          </Galeria>
          <div className="ancho historial">
            {ANIOS.map((a) => { const lista = ENCUENTROS.filter((e) => e.fecha.startsWith(a)); return (
              <details key={a}><summary>{a}<span>{lista.length} encuentros</span></summary>
                <ol>{lista.map((e) => <li key={e.id}><time dateTime={e.fecha}>{DIA.format(new Date(e.fecha))}</time><a href={enlace(e.id)}>{e.titulo}</a><span>{e.lugar}</span></li>)}</ol>
              </details>
            ); })}
          </div>
        </section>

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
          <div className="cierre-texto"><Bloque simbolo="montana" color="naranja" /><div><h2>Falta tu bloque.</h2><div className="acciones"><a className="boton" href={MEETUP}>Únete en Meetup</a><a className="boton naranja" href={WHATSAPP}>Únete al WhatsApp</a></div></div></div>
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
