// Dibuja el Illimani a partir de elevación real (Terrain Tiles, Registry of Open Data on AWS).
// Produce: datos/illimani-lineas.json, datos/illimani-tejido.json y herramientas/.cache/relieve.png
import { existsSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import sharp from "sharp";

const Z = 12, N = 2 ** Z, CACHE = "herramientas/.cache/dem";
const xDe = (lon) => ((lon + 180) / 360) * N;
const yDe = (lat) => { const r = (lat * Math.PI) / 180; return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * N; };
const X0 = Math.floor(xDe(-68.2)), X1 = Math.floor(xDe(-67.6));
const Y0 = Math.floor(yDe(-16.44)), Y1 = Math.floor(yDe(-16.86));
const W = (X1 - X0 + 1) * 256, H = (Y1 - Y0 + 1) * 256;
const alt = new Float32Array(W * H);
mkdirSync(CACHE, { recursive: true });
for (let x = X0; x <= X1; x++) for (let y = Y0; y <= Y1; y++) {
  const f = `${CACHE}/${Z}_${x}_${y}.png`;
  if (!existsSync(f)) {
    const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`);
    if (!r.ok) throw new Error(`Tesela ${x}/${y}: HTTP ${r.status}`);
    writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  const { data, info } = await sharp(readFileSync(f)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
    const p = (j * 256 + i) * info.channels;
    alt[((y - Y0) * 256 + j) * W + (x - X0) * 256 + i] = data[p] * 256 + data[p + 1] + data[p + 2] / 256 - 32768;
  }
}
const MPP = (40075016 * Math.cos((16.63 * Math.PI) / 180)) / (N * 256);
const altura = (px, py) => {
  if (px < 1 || py < 1 || px > W - 3 || py > H - 3) return -1e4;
  const i = px | 0, j = py | 0, a = px - i, b = py - j, k = j * W + i;
  return (alt[k] * (1 - a) + alt[k + 1] * a) * (1 - b) + (alt[k + W] * (1 - a) + alt[k + W + 1] * a) * b;
};
// Cámara ajustada por búsqueda contra una foto clásica del Illimani desde La Paz (correlación del perfil: 0,985).
const cam = { x: (xDe(-68.04) - X0) * 256, y: (yDe(-16.54) - Y0) * 256, h: 3900 };
const obj = { x: (xDe(-67.785) - X0) * 256, y: (yDe(-16.645) - Y0) * 256 };
const rumbo = Math.atan2(obj.y - cam.y, obj.x - cam.x) + (0.9 * Math.PI) / 180;
const CAMPO = (16.5 * Math.PI) / 180;
const EXAG = 1; // sin exagerar: así se ve de verdad

function vista(ancho, alto, base) {
  const esc = ancho / CAMPO;
  const prof = new Float32Array(ancho * alto).fill(0), luz = new Float32Array(ancho * alto), cota = new Float32Array(ancho * alto), pend = new Float32Array(ancho * alto);
  for (let c = 0; c < ancho; c++) {
    const a = rumbo + (c / ancho - 0.5) * CAMPO, dx = Math.cos(a), dy = Math.sin(a);
    let tope = alto;
    for (let d = 12000; d < 42000; d += 20) {
      const px = cam.x + (dx * d) / MPP, py = cam.y + (dy * d) / MPP, h = altura(px, py);
      if (h < 0) continue;
      const fila = base - (((h - cam.h) * EXAG) / d) * esc;
      const f0 = Math.max(0, Math.ceil(fila));
      if (f0 < tope) {
        const gx = (altura(px + 1.5, py) - altura(px - 1.5, py)) / (3 * MPP), gy = (altura(px, py + 1.5) - altura(px, py - 1.5)) / (3 * MPP);
        const n = Math.hypot(gx, gy, 1), l = (gx * 0.75 + gy * 0.35 + 0.55) / n; // sol del atardecer, a espaldas de quien mira
        for (let f = f0; f < tope; f++) { const p = f * ancho + c; prof[p] = d; luz[p] = l; cota[p] = h; pend[p] = Math.hypot(gx, gy); }
        tope = f0;
      }
    }
  }
  return { ancho, alto, prof, luz, cota, pend };
}

// ---- 1. Líneas: perfiles sucesivos con ocultación
{
  const A = 1600, ALTO = 500, base = 492, esc = A / CAMPO, paso = 2;
  const max = new Float32Array(A / paso + 1).fill(1e9);
  const simplifica = (p, e) => {
    if (p.length < 3) return p;
    let m = 0, k = 0; const [a, b] = [p[0], p.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } }
    return m > e ? [...simplifica(p.slice(0, k + 1), e).slice(0, -1), ...simplifica(p.slice(k), e)] : [a, b];
  };
  const aRuta = (p) => "M" + p.map(([x, y]) => `${x} ${y.toFixed(1)}`).join("L");
  const capas = [];
  let d0 = 24000;
  for (let d = 16000; d < 42000; d += 60) {
    const guarda = d - d0 >= 190; if (guarda) d0 = d;
    let tramo = [], rutas = [];
    const cierra = () => { if (tramo.length > 7) rutas.push(aRuta(simplifica(tramo, 0.55))); tramo = []; };
    for (let i = 0; i < max.length; i++) {
      const a = rumbo + ((i * paso) / A - 0.5) * CAMPO;
      const h = altura(cam.x + (Math.cos(a) * d) / MPP, cam.y + (Math.sin(a) * d) / MPP);
      const y = base - (((h - cam.h) * EXAG) / d) * esc;
      if (h > 0 && y < max[i]) { max[i] = y; if (guarda && y < ALTO) tramo.push([i * paso, y]); else cierra(); } else cierra();
    }
    cierra();
    if (rutas.length) capas.push(rutas.join(""));
  }
  const cresta = aRuta(simplifica([...max].map((y, i) => [i * paso, y]), 0.4));
  writeFileSync("datos/illimani-lineas.json", JSON.stringify({ ancho: A, alto: ALTO, capas, cresta }));
  console.log("líneas:", capas.length, "capas,", (JSON.stringify(capas).length / 1024).toFixed(0), "KB; cima y =", Math.min(...max).toFixed(0));
}

// ---- 2. Relieve al atardecer: nieve rosada y roca violeta
{
  const A = 2400, ALTO = 1000, v = vista(A * 2, ALTO * 2, 1560), px = Buffer.alloc(v.ancho * v.alto * 4);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rampa = (c) => { const k = c.map(rgb); return (t) => { const q = Math.min(0.9999, Math.max(0, t)) * (k.length - 1), i = q | 0, f = q - i; return k[i].map((x, j) => x + (k[i + 1][j] - x) * f); }; };
  const nieve = rampa(["#8d78b0", "#c3a5cf", "#f0cfe0", "#fff1f2"]), roca = rampa(["#21183f", "#3a2a5e", "#584079", "#7d5c8f"]);
  const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Ruido suave para que el borde de la nieve no sea una mancha lisa
  const azar = (x, y) => { const q = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return q - Math.floor(q); };
  const ruido = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = suave(0, 1, x - i), b = suave(0, 1, y - j); return (azar(i, j) * (1 - a) + azar(i + 1, j) * a) * (1 - b) + (azar(i, j + 1) * (1 - a) + azar(i + 1, j + 1) * a) * b - 0.5; };
  for (let p = 0; p < v.ancho * v.alto; p++) {
    if (!v.prof[p]) continue;
    const X = p % v.ancho, Y = (p / v.ancho) | 0, g = ruido(X / 90 + Y / 60, Y / 34) * 1.1 + ruido(X / 30 + Y / 18, Y / 13) * 0.7 + ruido(X / 9, Y / 6) * 0.35;
    const l = v.luz[p], h = v.cota[p];
    // Cuanto más empinada la ladera, más arriba empieza la nieve: así aparecen las franjas de roca.
    const linea = 4930 + 1150 * suave(0.8, 1.35, v.pend[p]) + 330 * g;
    const n = suave(-70, 70, h - linea), t = suave(0.25, 1.02, l + g * 0.07), a = nieve(t), b = roca(t), bruma = 0.42 * suave(4700, 3000, h);
    for (let i = 0; i < 3; i++) { const c = b[i] + (a[i] - b[i]) * n; px[p * 4 + i] = c + ([122, 98, 150][i] - c) * bruma; }
    px[p * 4 + 3] = 255;
  }
  await sharp(px, { raw: { width: v.ancho, height: v.alto, channels: 4 } }).resize(A, ALTO).png().toFile("herramientas/.cache/relieve.png");
}

// ---- 3. Cuadrícula para el tejido: 0 cielo, 1-4 nieve, 5-8 roca
{
  const C = 128, F = 52, K = 6, v = vista(C * K, F * K, F * K * 0.98), filas = [];
  for (let f = 0; f < F; f++) { let s = "";
    for (let c = 0; c < C; c++) {
      let l = 0, h = 0, n = 0;
      for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const p = (f * K + j) * v.ancho + c * K + i; if (v.prof[p]) { l += v.luz[p]; h += v.cota[p]; n++; } }
      if (n < (K * K) / 2) { s += "0"; continue; }
      l /= n; h /= n; const t = l < 0.55 ? 0 : l < 0.74 ? 1 : l < 0.86 ? 2 : 3;
      s += (h > 5150 ? 1 : 5) + t;
    } filas.push(s); }
  writeFileSync("datos/illimani-tejido.json", JSON.stringify({ columnas: C, filas }));
}
