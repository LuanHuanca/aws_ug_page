import { MEETUP, WHATSAPP, YOUTUBE } from "@/datos/contenido";
import { Bloque } from "./Bloque";

const MENU = [["/#temas", "Temas"], ["/#recorrido", "Recorrido"], ["/encuentros/", "Encuentros"], ["/#participa", "Participa"], ["/#preguntas", "Preguntas"]];
const Logo = () => (
  <a className="logo" href="/">
    <Bloque simbolo="montana" color="naranja" />
    <span className="logo-aws"><img src="/img/aws.svg" alt="AWS" width={478} height={296} /></span>
    <span>User Group<br />La Paz</span>
  </a>
);
const Enlaces = () => <>{MENU.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</>;

export const Cabecera = () => (
  <>
    <a className="saltar" href="#contenido">Saltar al contenido</a>
    <header className="cabecera"><Logo /><nav aria-label="Principal"><Enlaces /></nav><a className="boton" href={MEETUP}>Únete</a></header>
  </>
);
export const Pie = () => (
  <footer className="pie">
    <Logo />
    <nav aria-label="Enlaces"><Enlaces /><a href={MEETUP}>Meetup</a><a href={WHATSAPP}>WhatsApp</a><a href={YOUTUBE}>YouTube</a><a href="https://www.meetup.com/aws-girls-bolivia/">AWS Girls Bolivia</a><a href="https://day.awscommunity.org.bo/">AWS Community Day Bolivia</a></nav>
    <p>Comunidad organizada por voluntarios; este sitio no pertenece a Amazon ni lo representa. AWS y Amazon Web Services son marcas de Amazon.com, Inc. o sus afiliadas. El Illimani de esta página está trazado con datos de elevación de <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a>.</p>
  </footer>
);
