"use client";
import { useSyncExternalStore } from "react";
import { EVENTOS, MEETUP, WHATSAPP } from "@/datos/contenido";
import { Bloque } from "./Bloque";

const nada = () => () => {};
/** Muestra el próximo encuentro y lo retira solo cuando termina, sin volver a publicar el sitio. */
export function Parada() {
  const hora = useSyncExternalStore(nada, () => Math.floor(Date.now() / 60000), () => 0);
  const ev = [...EVENTOS].reverse().find((e) => Date.parse(e.fin) > hora * 60000 && (hora || e === EVENTOS[0]));
  if (!ev) return (
    <div className="parada"><Bloque simbolo="taza" color="rosa" />
      <div><h2>La próxima parada se anuncia en Meetup</h2><p className="grande">Únete al grupo y te llega el aviso apenas haya fecha, lugar y charlas.</p><div className="acciones"><a className="boton" href={MEETUP}>Ver el grupo en Meetup</a><a className="boton claro" href={WHATSAPP}>Únete al WhatsApp</a></div></div>
    </div>
  );
  return (
    <div className="parada"><Bloque simbolo={ev.simbolo} color={ev.color} />
      <div>
        <p className="cuando"><time dateTime={ev.inicio}>{ev.fecha}</time></p>
        <h2>{ev.titulo}</h2>
        {ev.resumen && <p className="grande">{ev.resumen}</p>}
        <ul className="charlas">{ev.charlas.map((c) => <li key={c.titulo}><strong>{c.titulo}</strong>{c.persona && <span>{c.persona}</span>}</li>)}</ul>
        <p className="donde">{ev.lugar}{ev.direccion && `, ${ev.direccion}`}. {ev.mapa && <a href={ev.mapa}>Cómo llegar</a>}</p>
        <a className="boton" href={ev.url}>Confirmar asistencia</a>
      </div>
    </div>
  );
}
