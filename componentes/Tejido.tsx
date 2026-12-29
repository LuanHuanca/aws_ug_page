"use client";
import { useEffect, useRef } from "react";
import datos from "@/datos/illimani-tejido.json";
import { SIMBOLOS, type Simbolo } from "@/datos/simbolos";
import { alAcercarse, bucleVisible, sinMovimiento } from "./util";

const TONOS = ["#ff5a1f", "#ff4d9a", "#ffc61a", "#3ddc4a", "#3b82ff", "#b266ff", "#8a86ff", "#c3c6ff", "#ecebff", "#ffffff", "#2a1a66", "#4a2fa8", "#6b46d8", "#a067ff"];
const FIG: Simbolo[] = ["rombo", "chakana", "sol", "montana", "nube", "llama"];
const FRANJAS = [0, 0, 2, 1, 1, 0, 2, 2, 3, 0, 1]; // franjas del cielo, como un aguayo

/** El mismo Illimani de la portada, ahora construido con bloques. Reacciona al puntero. */
export function Tejido() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => alAcercarse(ref.current!, () => {
    const cv = ref.current!, ctx = cv.getContext("2d")!, quieto = sinMovimiento();
    const { columnas: C, filas } = datos, F = filas.length;
    let lado = 0, cols = 0, c0 = 0, W = 0, H = 0, dpr = 1, sellos: HTMLCanvasElement[] = [];
    let base = new Uint8Array(0), energia = new Float32Array(0), entrada = quieto ? 9 : 0;
    const ondas: { x: number; y: number; r: number }[] = [];
    const trazos = FIG.map((f) => new Path2D(SIMBOLOS[f]));

    const mide = () => {
      dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;
      lado = Math.max(W / C, H / F, 9); cols = Math.min(C, Math.ceil(W / lado)); c0 = Math.floor((C - cols) / 2);
      cv.width = W * dpr; cv.height = H * dpr;
      const px = Math.ceil(lado * dpr);
      sellos = TONOS.flatMap((t) => trazos.map((p) => { const s = document.createElement("canvas"); s.width = s.height = px; const g = s.getContext("2d")!; g.fillStyle = t; g.fillRect(0, 0, px, px); g.scale(px / 128, px / 128); g.translate(14, 14); g.fillStyle = "#0b0b0d"; g.fill(p, "evenodd"); return s; }));
      base = new Uint8Array(cols * F); energia = new Float32Array(cols * F);
      for (let f = 0; f < F; f++) for (let c = 0; c < cols; c++) {
        const v = +filas[f][c + c0]; let tono: number, fig: number;
        if (v === 0) { const y = f + Math.sin((c + c0) / 9) * 2.2 + Math.sin((c + c0) / 23) * 3; const k = Math.floor((y + 60) / 3) % FRANJAS.length; tono = FRANJAS[k]; fig = k % 3; }
        else if (v < 5) { tono = 5 + v; fig = 3; } else { tono = v + 5; fig = (f + c) % 9 === 0 ? 5 : 0; if ((c + c0 + f * 2) % 17 === 0) { tono = 1; fig = 1; } }
        base[f * cols + c] = tono * FIG.length + fig;
      }
    };
    const dibuja = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#0b0b0d"; ctx.fillRect(0, 0, W, H);
      const y0 = (H - F * lado) * 0.3, x0 = (W - cols * lado) / 2;
      for (let f = 0; f < F; f++) { const y = y0 + f * lado; if (y + lado < 0) continue;
        for (let c = 0; c < cols; c++) {
          const i = f * cols + c, aparece = Math.min(1, Math.max(0, entrada * 2.2 - (F - f) / F - Math.abs(c / cols - 0.5) * 0.7));
          if (aparece <= 0) continue;
          const e = energia[i], b = base[i], giro = Math.abs(Math.cos(e * Math.PI)), otra = e > 0.5;
          const s = sellos[otra ? ((b / FIG.length + 3 + (c % 3)) % 6 | 0) * FIG.length + ((b + 2) % FIG.length) : b], w = lado * Math.max(0.06, giro) * aparece, h = lado * aparece;
          ctx.drawImage(s, x0 + c * lado + (lado - w) / 2, y + (lado - h) / 2, w + (w > lado * 0.99 ? 0.4 : 0), h + 0.4);
        } }
    };
    const toca = (x: number, y: number, radio: number, fuerza: number) => {
      const y0 = (H - F * lado) * 0.3, x0 = (W - cols * lado) / 2, cx = (x - x0) / lado, cy = (y - y0) / lado;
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
    let activo = true, para = () => {};
    if (!quieto) {
      zona.addEventListener("pointermove", mueve, { passive: true }); zona.addEventListener("pointerdown", clic);
      para = bucleVisible(cv, (dt) => {
        if (!activo) return;
        entrada += dt * 0.85;
        for (const o of ondas) { o.r += dt * 620; for (let a = 0; a < 6.28; a += Math.min(0.3, 40 / (o.r + 20))) toca(o.x + Math.cos(a) * o.r, o.y + Math.sin(a) * o.r, 2.2, 1); }
        while (ondas.length && ondas[0].r > Math.max(W, H)) ondas.shift();
        dibuja();
        let queda = entrada < 1.4 || ondas.length > 0;
        for (let i = 0; i < energia.length; i++) if (energia[i] > 0) { energia[i] = Math.max(0, energia[i] - dt * 0.9); queda = true; }
        if (!queda) { dibuja(); activo = false; }
      });
    }
    return () => { para(); ro.disconnect(); zona.removeEventListener("pointermove", mueve); zona.removeEventListener("pointerdown", clic); };
  }), []);
  return <canvas ref={ref} className="tejido" aria-hidden="true" />;
}
