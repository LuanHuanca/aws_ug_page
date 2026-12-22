"use client";
import { useEffect, useRef } from "react";
import { COLORES, SIMBOLOS, type Color, type Simbolo } from "@/datos/simbolos";
import { bucleVisible, sinMovimiento } from "./util";

type Def = { x: number; y: number; mx: number; my: number; t: number; caras: [Simbolo, Color][] };
// x/y: posición de reposo en escritorio (fracción de la portada); mx/my: en el celular; t: tamaño relativo.
const CUBOS: Def[] = [
  { x: 0.71, y: 0.25, mx: 0.57, my: 0.88, t: 1.25, caras: [["cabina", "naranja"], ["montana", "azul"], ["sol", "amarillo"]] },
  { x: 0.61, y: 0.22, mx: 0.5, my: 0.76, t: 0.8, caras: [["chakana", "rosa"], ["nube", "blanco"], ["codigo", "verde"]] },
  { x: 0.88, y: 0.44, mx: 0.74, my: 0.93, t: 0.85, caras: [["llama", "verde"], ["rombo", "naranja"], ["taza", "rosa"]] },
  { x: 0.52, y: 0.28, mx: 0.17, my: 0.71, t: 1, caras: [["marraqueta", "amarillo"], ["zampona", "violeta"], ["cabina", "azul"]] },
  { x: 0.75, y: 0.79, mx: 0.27, my: 0.9, t: 1.05, caras: [["nube", "azul"], ["llama", "amarillo"], ["chakana", "naranja"]] },
  { x: 0.55, y: 0.74, mx: 0.42, my: 0.94, t: 0.7, caras: [["sombrero", "violeta"], ["sol", "rosa"], ["montana", "verde"]] },
  { x: 0.81, y: 0.27, mx: 0.84, my: 0.7, t: 0.6, caras: [["codigo", "blanco"], ["taza", "naranja"], ["rombo", "violeta"]] },
];
const LADOS = ["frente", "derecha", "arriba", "atras", "izquierda", "abajo"];

export function Cubos() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caja = ref.current!, quieto = sinMovimiento();
    let W = 0, H = 0, movil = false;
    const raton = { x: -9999, y: -9999 };
    const cs = CUBOS.map((d, i) => ({ d, el: caja.children[i] as HTMLElement, cuerpo: caja.children[i].firstElementChild as HTMLElement, x: 0, y: 0, vx: 0, vy: 0, rx: -22, ry: 32 + i * 9, wx: 0, wy: 0, giro: 0, r: 0, asido: false }));
    const pinta = (c: (typeof cs)[number]) => {
      c.el.style.transform = `translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0)`;
      c.cuerpo.style.transform = `rotateX(${c.rx.toFixed(1)}deg) rotateY(${c.ry.toFixed(1)}deg)`;
    };
    const casaX = (c: (typeof cs)[number]) => (movil ? c.d.mx : c.d.x) * W, casaY = (c: (typeof cs)[number]) => (movil ? c.d.my : c.d.y) * H;
    const mide = (primera = false) => {
      W = caja.clientWidth; H = caja.clientHeight; movil = W < 800;
      const base = movil ? 38 : Math.min(84, Math.max(58, W * 0.052));
      for (const c of cs) { const t = base * c.d.t; c.r = t * 0.75; c.el.style.setProperty("--t", `${t}px`); if (primera || quieto) { c.x = casaX(c); c.y = quieto ? casaY(c) : casaY(c) - H * 0.5; } pinta(c); }
    };
    mide(true);
    caja.dataset.listo = "";
    const ro = new ResizeObserver(() => mide()); ro.observe(caja);

    const quitar: (() => void)[] = [];
    for (const c of cs) {
      let dx = 0, dy = 0, ax = 0, ay = 0, at = 0, camino = 0;
      const local = (e: PointerEvent) => { const r = caja.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const baja = (e: PointerEvent) => { c.asido = true; c.el.setPointerCapture(e.pointerId); const [x, y] = local(e); dx = c.x - x; dy = c.y - y; ax = x; ay = y; at = e.timeStamp; camino = 0; c.vx = c.vy = 0; };
      const mueve = (e: PointerEvent) => {
        if (!c.asido) return;
        const [x, y] = local(e), dt = Math.max(8, e.timeStamp - at) / 1000;
        camino += Math.hypot(x - ax, y - ay);
        c.vx = c.vx * 0.5 + ((x - ax) / dt) * 0.5; c.vy = c.vy * 0.5 + ((y - ay) / dt) * 0.5;
        c.x = x + dx; c.y = y + dy; ax = x; ay = y; at = e.timeStamp;
        if (quieto) pinta(c);
      };
      const suelta = () => { if (!c.asido) return; c.asido = false; if (camino < 6) { c.giro += 90; c.vy -= 260; if (quieto) { c.ry += 90; pinta(c); } } const v = Math.hypot(c.vx, c.vy); if (v > 1800) { c.vx *= 1800 / v; c.vy *= 1800 / v; } };
      c.el.addEventListener("pointerdown", baja); c.el.addEventListener("pointermove", mueve); c.el.addEventListener("pointerup", suelta); c.el.addEventListener("pointercancel", suelta);
      quitar.push(() => { c.el.removeEventListener("pointerdown", baja); c.el.removeEventListener("pointermove", mueve); c.el.removeEventListener("pointerup", suelta); c.el.removeEventListener("pointercancel", suelta); });
    }
    const raster = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = caja.getBoundingClientRect(); raton.x = e.clientX - r.left; raton.y = e.clientY - r.top; };
    addEventListener("pointermove", raster, { passive: true });

    const para = quieto ? () => {} : bucleVisible(caja, (dt, t) => {
      cs.forEach((c, i) => {
        if (!c.asido) {
          const hx = casaX(c) + Math.sin(t * 0.5 + i * 1.7) * 12, hy = casaY(c) + Math.sin(t * 0.8 + i * 2.3) * 16;
          let fx = (hx - c.x) * 7, fy = (hy - c.y) * 7;
          const mx = c.x - raton.x, my = c.y - raton.y, m = Math.hypot(mx, my) || 1, alcance = c.r + 110;
          if (m < alcance && m > c.r * 0.8) { const f = (1 - m / alcance) * 1500; fx += (mx / m) * f; fy += (my / m) * f; }
          for (const o of cs) if (o !== c) { const ox = c.x - o.x, oy = c.y - o.y, d = Math.hypot(ox, oy) || 1, min = c.r + o.r; if (d < min) { const f = (min - d) * 60; fx += (ox / d) * f; fy += (oy / d) * f; } }
          c.vx = (c.vx + fx * dt) * Math.exp(-2.3 * dt); c.vy = (c.vy + fy * dt) * Math.exp(-2.3 * dt);
          c.x += c.vx * dt; c.y += c.vy * dt;
          if ((c.x < c.r && c.vx < 0) || (c.x > W - c.r && c.vx > 0)) c.vx *= -0.7;
          if ((c.y < c.r && c.vy < 0) || (c.y > H - c.r && c.vy > 0)) c.vy *= -0.7;
        }
        c.wy += (c.vx * 1.1 - c.wy) * Math.min(1, dt * 5); c.wx += (-c.vy * 0.5 - c.wx) * Math.min(1, dt * 5);
        const g = c.giro * Math.min(1, dt * 7); c.giro -= g;
        c.ry += (c.wy + 9) * dt + g;
        c.rx += c.wx * dt + (-22 + Math.sin(t * 0.6 + i) * 9 - c.rx) * dt * 1.6;
        pinta(c);
      });
    });
    return () => { para(); ro.disconnect(); quitar.forEach((q) => q()); removeEventListener("pointermove", raster); };
  }, []);

  return (
    <div className="cubos" ref={ref} aria-hidden="true">
      {CUBOS.map((c, i) => (
        <div className="cubo" key={i}>
          <div className="cubo-cuerpo">
            {LADOS.map((l, j) => { const [s, k] = c.caras[j % 3]; return (
              <svg key={l} className={`cara ${l}`} viewBox="0 0 140 140"><rect width="140" height="140" fill={COLORES[k]} /><path transform="translate(20 20)" d={SIMBOLOS[s]} fillRule="evenodd" fill="#0b0b0d" /></svg>
            ); })}
          </div>
        </div>
      ))}
    </div>
  );
}
