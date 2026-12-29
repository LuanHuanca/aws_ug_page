"use client";
import { useEffect, useRef } from "react";

// En el celular se pide algo menos que su tamaño real: es el elemento más pesado de la portada y la diferencia no se nota.
const MEDIDA = "(max-width: 860px) 85vw, 62vw";

/** El Illimani y las casas de La Paz en la portada: se desvanece al bajar. */
export function Illimani() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!, zona = el.parentElement!;
    let id = 0;
    const mide = () => { id = 0; const r = zona.getBoundingClientRect(); el.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / (r.height * 0.85))).toFixed(4)); };
    const pide = () => { id ||= requestAnimationFrame(mide); };
    mide();
    addEventListener("scroll", pide, { passive: true });
    addEventListener("resize", pide);
    return () => { cancelAnimationFrame(id); removeEventListener("scroll", pide); removeEventListener("resize", pide); };
  }, []);
  return (
    <div className="illimani" ref={ref} aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet="/img/illimani-800.avif 800w, /img/illimani-1100.avif 1100w, /img/illimani-1600.avif 1600w" sizes={MEDIDA} />
        <img src="/img/illimani-1600.webp" srcSet="/img/illimani-800.webp 800w, /img/illimani-1100.webp 1100w, /img/illimani-1600.webp 1600w" sizes={MEDIDA} width={2400} height={1240} alt="" fetchPriority="high" decoding="async" />
      </picture>
    </div>
  );
}
