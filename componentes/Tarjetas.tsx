"use client";
import { useState } from "react";
import ENCUENTROS from "@/datos/encuentros.json";
import { MEETUP } from "@/datos/contenido";
import { COLORES, SIMBOLOS, type Simbolo } from "@/datos/simbolos";

const TONOS = [COLORES.naranja, COLORES.amarillo, COLORES.rosa, COLORES.verde, "#5b9bff", COLORES.violeta];
const FIGURAS = Object.keys(SIMBOLOS) as Simbolo[];
const MES = new Intl.DateTimeFormat("es-BO", { month: "short", timeZone: "UTC" });
const ANIOS = [...new Set(ENCUENTROS.map((e) => e.fecha.slice(0, 4)))];
const enLinea = (e: (typeof ENCUENTROS)[number]) => e.lugar === "En línea";

export function Tarjetas() {
  const [anio, setAnio] = useState(""), [modo, setModo] = useState("");
  const lista = ENCUENTROS.filter((e) => e.fecha.startsWith(anio) && (!modo || enLinea(e) === (modo === "linea")));
  const Filtro = ({ valor, actual, pon, children }: { valor: string; actual: string; pon: (v: string) => void; children: React.ReactNode }) => <button type="button" aria-pressed={valor === actual} onClick={() => pon(valor)}>{children}</button>;
  return (
    <>
      <div className="filtros">
        <div role="group" aria-label="Año"><Filtro valor="" actual={anio} pon={setAnio}>Todos</Filtro>{ANIOS.map((a) => <Filtro key={a} valor={a} actual={anio} pon={setAnio}>{a}</Filtro>)}</div>
        <div role="group" aria-label="Modalidad"><Filtro valor="" actual={modo} pon={setModo}>Todas</Filtro><Filtro valor="sala" actual={modo} pon={setModo}>Presenciales</Filtro><Filtro valor="linea" actual={modo} pon={setModo}>En línea</Filtro></div>
        <p aria-live="polite">{lista.length === 1 ? "1 encuentro" : `${lista.length} encuentros`}</p>
      </div>
      {lista.length ? (
        <ul className="tarjetas">
          {lista.map((e) => { const i = ENCUENTROS.indexOf(e), tono = TONOS[i % TONOS.length]; return (
            <li key={e.id} style={{ "--tono": tono } as React.CSSProperties}>
              <a href={`${MEETUP}events/${e.id}/`}>
                {e.afiche ? <img src={`/img/encuentros/${e.id}.webp`} alt="" width={640} height={360} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
                  : <svg className="sin-afiche" viewBox="0 0 640 360" aria-hidden="true">{[0, 1, 2].map((k) => <path key={k} transform={`translate(${70 + k * 180} 110) scale(1.4)`} d={SIMBOLOS[FIGURAS[(i * 5 + k * 4) % FIGURAS.length]]} fillRule="evenodd" />)}</svg>}
                <span className="tarjeta-pie">
                  <time dateTime={e.fecha}><b>{+e.fecha.slice(8)}</b>{MES.format(new Date(e.fecha)).replace(".", "")} {e.fecha.slice(0, 4)}</time>
                  <span><strong>{e.titulo}</strong><small>{e.lugar}</small></span>
                </span>
              </a>
            </li>
          ); })}
        </ul>
      ) : <p className="grande sin-nada">No hubo encuentros así en {anio}. Prueba con otro año o modalidad.</p>}
    </>
  );
}
