import { Cubos } from "@/componentes/Cubos";
import { Illimani } from "@/componentes/Illimani";
import { Micro } from "@/componentes/Micro";
import { Cabecera, Pie } from "@/componentes/Marco";
import { TarjetaPersona } from "@/componentes/Persona";
import { Tejido } from "@/componentes/Tejido";
import { LIDERES } from "@/datos/personas";
import { SIMBOLOS } from "@/datos/simbolos";
import { Temas } from "@/componentes/Temas";
import { Vibora } from "@/componentes/Vibora";
import { COMUNIDAD, MEETUP, METRICAS, PARTICIPAR, PREGUNTAS, WHATSAPP, YOUTUBE } from "@/datos/contenido";

export default function Inicio() {
  const datos = { "@context": "https://schema.org", "@type": "Organization", name: "AWS User Group La Paz", sameAs: [MEETUP, YOUTUBE], foundingDate: "2023-07-18", address: { "@type": "PostalAddress", addressLocality: "La Paz", addressCountry: "BO" } };
  return (
    <>
      <Cabecera actual="/" />
      <main id="contenido">
        <section className="portada" id="inicio">
          <Illimani />
          <Cubos />
          <div className="portada-texto">
            <h1>Aquí la nube queda más cerca.</h1>
            <p className="grande">Somos la comunidad de AWS en La Paz, Bolivia. Nos juntamos a aprender, mostrar lo que hacemos y tomar café con marraqueta.</p>
            <div className="acciones"><a className="boton claro" href={MEETUP}>Meetup</a><a className="boton hueco" href={WHATSAPP}>WhatsApp</a></div>
          </div>
        </section>
        <Micro />
        <section className="metricas" aria-label="El grupo en cifras"><ul className="ancho">{METRICAS.map((m) => <li key={m.texto}><strong>{m.cifra}</strong> <span>{m.texto}</span></li>)}</ul></section>

        <section className="intro ancho" id="temas">
          <div className="intro-texto">
            <h2>¿Qué línea tomas hoy?</h2>
            <p className="grande">Ya somos {COMUNIDAD.miembros} personas aprendiendo juntas en cafés, oficinas y universidades de La Paz, y también en línea. Elige un tema y súbete.</p>
          </div>
          <Temas />
        </section>

        <Vibora />

        <section className="lideres" id="lideres">
          <div className="ancho personas"><h2>Quienes lideran el grupo</h2><ul>{LIDERES.map((p, i) => <TarjetaPersona key={p.id} p={p} i={i} breve />)}</ul></div>
        </section>

        <section className="participa" id="participa">
          <h2>Esto lo construimos entre todos</h2>
          {PARTICIPAR.map((p) => <div key={p.titulo} className={`pieza ${p.color}`}><svg viewBox="0 0 100 100" aria-hidden="true"><path d={SIMBOLOS[p.simbolo]} fillRule="evenodd" /></svg><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></div>)}
          <p className="participa-pie">Conoce a <a href="/speakers/">quienes ya dieron charlas</a>. ¿Tienes una idea o un lugar? Cuéntanos en el <a href={WHATSAPP}>grupo de WhatsApp</a> o por <a href={MEETUP}>Meetup</a>.</p>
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
      <Pie />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
    </>
  );
}
