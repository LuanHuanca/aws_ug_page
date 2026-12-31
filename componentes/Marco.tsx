import { MEETUP, WHATSAPP, YOUTUBE } from "@/datos/contenido";
import { Bloque } from "./Bloque";

// Solo páginas: las secciones del inicio se recorren bajando, y mezclarlas aquí confundía.
const MENU = [["/", "Inicio"], ["/encuentros/", "Encuentros"], ["/speakers/", "Speakers"]];
const Logo = () => (
  <a className="logo" href="/">
    <Bloque simbolo="montana" color="naranja" />
    <span className="logo-aws"><img src="/img/aws.svg" alt="AWS" width={478} height={296} /></span>
    <span>User Group<br />La Paz</span>
  </a>
);

export const Cabecera = ({ actual }: { actual: string }) => (
  <>
    <a className="saltar" href="#contenido">Saltar al contenido</a>
    <header className="cabecera"><Logo /><nav aria-label="Principal">{MENU.map(([h, t]) => <a key={h} href={h} aria-current={h === actual ? "page" : undefined}>{t}</a>)}</nav><a className="boton" href={MEETUP}>Únete</a></header>
  </>
);
export const Pie = () => (
  <footer className="pie">
    <p>Con mucho cariño de Luan <svg viewBox="0 0 24 22" role="img" aria-label="corazón"><path d="M12 22L2 12A6.3 6.3 0 0 1 12 3.5 6.3 6.3 0 0 1 22 12Z" /></svg></p>
    <nav aria-label="Enlaces"><a href="/encuentros/">Encuentros</a><a href="/speakers/">Speakers</a><a href={MEETUP}>Meetup</a><a href={WHATSAPP}>WhatsApp</a><a href={YOUTUBE}>YouTube</a></nav>
  </footer>
);
