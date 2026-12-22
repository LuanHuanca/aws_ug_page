"use client";
import { useRef } from "react";

/** Carril deslizable: rueda, dedo, teclado, botones o arrastre con el mouse. */
export function Galeria({ children }: { children: React.ReactNode }) {
  const carril = useRef<HTMLUListElement>(null), arrastre = useRef({ x: 0, inicio: 0, activo: false, movio: false });
  const mueve = (d: number) => carril.current!.scrollBy({ left: d * carril.current!.clientWidth * 0.8, behavior: "smooth" });
  return (
    <>
      <ul className="carril" ref={carril} tabIndex={0} aria-label="Afiches de encuentros anteriores"
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button === 0) arrastre.current = { x: e.clientX, inicio: e.currentTarget.scrollLeft, activo: true, movio: false }; }}
        onPointerMove={(e) => { const a = arrastre.current; if (!a.activo) return; const d = e.clientX - a.x; if (!a.movio && Math.abs(d) > 6) { a.movio = true; e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.classList.add("arrastrando"); } if (a.movio) e.currentTarget.scrollLeft = a.inicio - d; }}
        onPointerUp={(e) => { arrastre.current.activo = false; e.currentTarget.classList.remove("arrastrando"); }}
        onPointerCancel={(e) => { arrastre.current.activo = false; e.currentTarget.classList.remove("arrastrando"); }}
        onPointerLeave={() => { if (!arrastre.current.movio) arrastre.current.activo = false; }}
        onClickCapture={(e) => { if (arrastre.current.movio) { e.preventDefault(); e.stopPropagation(); arrastre.current.movio = false; } }}
        onDragStart={(e) => e.preventDefault()}>
        {children}
      </ul>
      <div className="carril-botones">
        <button type="button" aria-label="Afiches anteriores" onClick={() => mueve(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" /></svg></button>
        <button type="button" aria-label="Más afiches" onClick={() => mueve(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L17 12L9 20" /></svg></button>
      </div>
    </>
  );
}
