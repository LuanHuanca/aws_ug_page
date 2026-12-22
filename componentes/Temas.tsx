"use client";
import { useRef, useState } from "react";
import { LINEAS, MEETUP } from "@/datos/contenido";
import { Bloque } from "./Bloque";
import { Cabina } from "./Pasajeros";

/** Cada tema es una línea del teleférico: al elegirla llega su cabina con la descripción. */
export function Temas() {
  const [sel, setSel] = useState(0), l = LINEAS[sel];
  const botones = useRef<(HTMLButtonElement | null)[]>([]);
  const tecla = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (sel + d + LINEAS.length) % LINEAS.length;
    setSel(n); botones.current[n]?.focus();
  };
  return (
    <div className="temas" style={{ "--linea": l.tono } as React.CSSProperties}>
      <div className="lineas" role="tablist" aria-label="Temas del grupo" onKeyDown={tecla}>
        {LINEAS.map((x, i) => (
          <button key={x.id} ref={(n) => { botones.current[i] = n; }} type="button" role="tab" id={`linea-${x.id}`} aria-selected={i === sel} aria-controls="linea-panel" tabIndex={i === sel ? 0 : -1} onClick={() => setSel(i)}>
            <Bloque simbolo={x.simbolo} tono={x.tono} />{x.tema}
          </button>
        ))}
      </div>
      <div className="boleto" role="tabpanel" id="linea-panel" aria-labelledby={`linea-${l.id}`}>
        <svg className="boleto-cable" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24C60 24 90 38 150 38S270 10 350 10S470 38 550 38S650 24 700 24" /></svg>
        <div className="boleto-cabina" key={l.id}><Cabina n={sel} tono="#4a3a78" simbolo={l.simbolo} /></div>
        <div className="boleto-texto" key={`${l.id}-t`}>
          <p className="boleto-linea">{l.linea}</p>
          <h3>{l.tema}</h3>
          <p>{l.texto}</p>
          {l.charla && <p className="boleto-charla">Una de sus charlas: <a href={`${MEETUP}events/${l.charla.id}/`}>{l.charla.titulo}</a>{l.charla.persona && `, con ${l.charla.persona}`}.</p>}
        </div>
      </div>
    </div>
  );
}
