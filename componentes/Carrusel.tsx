"use client";
import { useEffect, useRef, useState } from "react";

const PAUSA = 3500, DESCANSO = 8000;

/**
 * Lista que en pantallas menores se desliza de lado (en laptop cabe entera y no hace nada).
 * Avanza sola mientras se ve; descansa unos segundos si la persona la toca, espera si hay un perfil abierto y no arranca con «reducir movimiento».
 */
export const Carrusel = ({ nombres, tonos, children }: { nombres: string[]; tonos: string[]; children: React.ReactNode }) => {
  const lista = useRef<HTMLUListElement>(null), quietaHasta = useRef(0);
  const [actual, setActual] = useState(0);

  const ir = (i: number) => {
    const ul = lista.current, li = ul?.children[i] as HTMLElement | undefined;
    if (ul && li) ul.scrollTo({ left: li.offsetLeft - (ul.children[0] as HTMLElement).offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const alDeslizar = () => {
    const ul = lista.current;
    if (!ul) return;
    const [a, b] = ul.children as unknown as HTMLElement[];
    const alFinal = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 4;
    setActual(alFinal && ul.scrollLeft > 0 ? nombres.length - 1 : Math.round(ul.scrollLeft / (b.offsetLeft - a.offsetLeft)));
  };

  useEffect(() => {
    const ul = lista.current;
    if (!ul || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const vista = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.6 });
    vista.observe(ul);
    const reloj = setInterval(() => {
      if (!visible || document.hidden || Date.now() < quietaHasta.current || ul.querySelector("[open], :focus-visible") || ul.scrollWidth <= ul.clientWidth + 4) return;
      const paso = (ul.children[1] as HTMLElement).offsetLeft - (ul.children[0] as HTMLElement).offsetLeft;
      const alFinal = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 4;
      ul.scrollTo({ left: alFinal ? 0 : (Math.round(ul.scrollLeft / paso) + 1) * paso, behavior: "smooth" });
    }, PAUSA);
    return () => { clearInterval(reloj); vista.disconnect(); };
  }, []);

  const descansar = () => { quietaHasta.current = Date.now() + DESCANSO; };
  return (
    <div onPointerDown={descansar} onTouchMove={descansar} onFocus={descansar}>
      <ul ref={lista} onScroll={alDeslizar}>{children}</ul>
      <div className="puntos">{nombres.map((n, i) => <button key={n} type="button" aria-label={`Ver a ${n}`} aria-current={i === actual || undefined} style={{ "--tono": tonos[i % tonos.length] } as React.CSSProperties} onClick={() => ir(i)} />)}</div>
    </div>
  );
};
