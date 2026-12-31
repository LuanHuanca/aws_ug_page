"use client";
import { useEffect, useRef } from "react";
import datos from "@/datos/illimani-tejido.json";
import { SIMBOLOS, type Simbolo } from "@/datos/simbolos";
import { bucleVisible, sinMovimiento } from "./util";

// [fondo, figura]. La figura solo contrasta fuerte en los seis colores vivos; en el paisaje es un matiz, para que se lea la montaña.
const TONOS = [
  ["#ff5a1f", "#0b0b0d"], ["#ff4d9a", "#0b0b0d"], ["#ffc61a", "#0b0b0d"], ["#3ddc4a", "#0b0b0d"], ["#3b82ff", "#0b0b0d"], ["#b266ff", "#0b0b0d"],
  ["#7c8be0", "#a3aff2"], ["#a9b8f5", "#8797e6"], ["#dbe3ff", "#b4c2f7"], ["#ffffff", "#ccd6fb"], // nieve, de sombra a luz
  ["#1b1248", "#2c1f6b"], ["#2b1d70", "#3f2d96"], ["#3f2c9a", "#5842bd"], ["#5a41c4", "#7a61e0"], // roca
  ["#1a0f3d", "#2c1b60"], ["#3a1560", "#51237f"], ["#6b1d74", "#872f8f"], ["#a42a6c", "#bf4483"], ["#d9485a", "#ea6d6d"], // cielo, de arriba al horizonte
];
const NIEVE = 6, ROCA = 10, CIELO = 14;
const FIG: Simbolo[] = ["rombo", "chakana", "sol", "montana", "nube", "llama"];
/** Repite en espejo lo que queda fuera de la cuadrícula. */
const espejo = (i: number, n: number) => { const k = ((i % (2 * n)) + 2 * n) % (2 * n); return k < n ? k : 2 * n - 1 - k; };

// Primera fila con montaña en cada columna. La silueta se suaviza y sus picos se alzan un poco para que el perfil se reconozca.
const PIE = 27, CIMA = Array.from({ length: datos.columnas }, (_, c) => datos.filas.findIndex((f) => f[c] !== "0"));
const PERFIL = CIMA.map((_, c) => { const v = [-1, 0, 1].reduce((s, d) => s + CIMA[espejo(c + d, CIMA.length)], 0) / 3; return v < PIE ? PIE - (PIE - v) * 1.3 : v; });
/** Reparto disperso y siempre igual, para estrellas y luces. */
const azar = (x: number, y: number) => (Math.imul(x + 97, 73856093) ^ Math.imul(y + 31, 19349663)) >>> 7;

/** El mismo Illimani de la portada, ahora construido con bloques. Reacciona al puntero. */
export function Tejido() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext("2d")!, quieto = sinMovimiento();
    const { columnas: C, filas } = datos;
    let lado = 0, cols = 0, F = 0, W = 0, H = 0, dpr = 1, sellos: HTMLCanvasElement[] = [];
    let base = new Uint8Array(0), energia = new Float32Array(0), entrada = quieto ? 9 : 0;
    const ondas: { x: number; y: number; r: number }[] = [];
    const trazos = FIG.map((f) => new Path2D(SIMBOLOS[f]));

    const mide = () => {
      dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;
      const movil = W <= 860;
      // En el celular entra la montaña completa sobre el recuadro; en pantallas anchas se corre a la derecha para que no la tape.
      lado = movil ? W / 70 : W / 112; cols = Math.ceil(W / lado); F = Math.ceil(H / lado);
      const c0 = movil ? 32 : -12, f0 = 6, alza = movil ? 1.5 : 1.25;
      cv.width = W * dpr; cv.height = H * dpr;
      const px = Math.ceil(lado * dpr);
      sellos = TONOS.flatMap((t) => trazos.map((p) => { const s = document.createElement("canvas"); s.width = s.height = px; const g = s.getContext("2d")!; g.fillStyle = t[0]; g.fillRect(0, 0, px, px); g.scale(px / 128, px / 128); g.translate(14, 14); g.fillStyle = t[1]; g.fill(p, "evenodd"); return s; }));
      base = new Uint8Array(cols * F); energia = new Float32Array(cols * F);
      for (let f = 0; f < F; f++) for (let c = 0; c < cols; c++) {
        const x = c + c0, m = espejo(x, C), r = f0 + f / alza, t = PERFIL[m], real = CIMA[m];
        // Entre la silueta alzada y el pie, las filas de los datos se estiran.
        const fila = r < PIE && t < PIE ? real + ((r - t) * (PIE - real)) / (PIE - t) : Math.max(r, real), n = Math.floor(fila);
        // Bajo los datos se repiten solo las últimas filas de roca, nunca la nieve.
        const v = r < t ? 0 : +filas[n < filas.length ? n : filas.length - 1 - espejo(n - filas.length, 14)][m];
        let tono: number, fig: number;
        if (v === 0) { const k = Math.min(4, Math.max(0, Math.floor((f / alza + Math.sin(x / 9) * 1.2) / 3.4))); tono = CIELO + k; fig = k % 3; if (azar(x, f) % 70 === 0) { tono = 2; fig = 2; } }
        else if (v < 5) { tono = NIEVE + v - 1; fig = 3; }
        else { tono = ROCA + v - 5; fig = (f + c) % 9 === 0 ? 5 : 0; if (azar(x, f) % 24 === 0) { tono = [0, 2, 1][f % 3]; fig = 1; } }
        base[f * cols + c] = tono * FIG.length + fig;
      }
    };
    const dibuja = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#0b0b0d"; ctx.fillRect(0, 0, W, H);
      for (let f = 0; f < F; f++) { const y = f * lado;
        for (let c = 0; c < cols; c++) {
          const i = f * cols + c, aparece = Math.min(1, Math.max(0, entrada * 2.2 - (F - f) / F - Math.abs(c / cols - 0.5) * 0.7));
          if (aparece <= 0) continue;
          const e = energia[i], b = base[i], giro = Math.abs(Math.cos(e * Math.PI)), otra = e > 0.5;
          const s = sellos[otra ? ((b / FIG.length + 3 + (c % 3)) % 6 | 0) * FIG.length + ((b + 2) % FIG.length) : b], w = lado * Math.max(0.06, giro) * aparece, h = lado * aparece;
          ctx.drawImage(s, c * lado + (lado - w) / 2, y + (lado - h) / 2, w + (w > lado * 0.99 ? 0.4 : 0), h + 0.4);
        } }
    };
    const toca = (x: number, y: number, radio: number, fuerza: number) => {
      const cx = x / lado, cy = y / lado;
      for (let f = Math.max(0, Math.floor(cy - radio)); f <= Math.min(F - 1, cy + radio); f++) for (let c = Math.max(0, Math.floor(cx - radio)); c <= Math.min(cols - 1, cx + radio); c++) {
        const d = Math.hypot(c + 0.5 - cx, f + 0.5 - cy); if (d < radio) { const i = f * cols + c; energia[i] = Math.max(energia[i], Math.min(1, (1 - d / radio) * 1.7) * fuerza); }
      }
    };
    mide(); dibuja();
    const ro = new ResizeObserver(() => { mide(); dibuja(); }); ro.observe(cv);
    const zona = cv.parentElement!;
    const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const mueve = (e: PointerEvent) => { const [x, y] = pos(e); toca(x, y, 5.5, 1); activo = true; };
    const clic = (e: PointerEvent) => { const [x, y] = pos(e); ondas.push({ x, y, r: 0 }); activo = true; };
    let activo = true;
    zona.addEventListener("pointermove", mueve, { passive: true }); zona.addEventListener("pointerdown", clic);
    const para = bucleVisible(cv, (dt) => {
      if (!activo) return;
      entrada += dt * 0.85;
      for (const o of ondas) { o.r += dt * 620; for (let a = 0; a < 6.28; a += Math.min(0.3, 40 / (o.r + 20))) toca(o.x + Math.cos(a) * o.r, o.y + Math.sin(a) * o.r, 2.2, 1); }
      while (ondas.length && ondas[0].r > Math.max(W, H)) ondas.shift();
      dibuja();
      let queda = entrada < 1.4 || ondas.length > 0;
      for (let i = 0; i < energia.length; i++) if (energia[i] > 0) { energia[i] = Math.max(0, energia[i] - dt * 0.9); queda = true; }
      if (!queda) { dibuja(); activo = false; }
    });
    return () => { para(); ro.disconnect(); zona.removeEventListener("pointermove", mueve); zona.removeEventListener("pointerdown", clic); };
  }, []);
  return <canvas ref={ref} className="tejido" aria-hidden="true" />;
}
