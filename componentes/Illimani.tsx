"use client";
import { useEffect, useRef } from "react";
import datos from "@/datos/illimani-lineas.json";

/** El Illimani solo en líneas: se traza al cargar y se va borrando al bajar. */
export function Illimani() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, zona = el.parentElement!;
    let id = 0;
    const mide = () => { id = 0; const r = zona.getBoundingClientRect(); el.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / (r.height - innerHeight * 0.75))).toFixed(4)); };
    const pide = () => { id ||= requestAnimationFrame(mide); };
    mide();
    addEventListener("scroll", pide, { passive: true });
    addEventListener("resize", pide);
    return () => { cancelAnimationFrame(id); removeEventListener("scroll", pide); removeEventListener("resize", pide); };
  }, []);
  const n = datos.capas.length;
  return (
    <div className="illimani" ref={ref} aria-hidden="true">
      <svg viewBox={`0 0 ${datos.ancho} ${datos.alto}`} preserveAspectRatio="xMidYMax slice">
        {datos.capas.map((d, i) => <path key={i} d={d} pathLength={1} style={{ "--i": (i / n).toFixed(3) } as React.CSSProperties} />)}
        <path className="cresta" d={datos.cresta} pathLength={1} style={{ "--i": 1 } as React.CSSProperties} />
      </svg>
    </div>
  );
}
