// Ilustración de La Paz al atardecer: relieve real del Illimani + laderas de casas generadas con semilla fija.
import sharp from "sharp";
const W = 2400, H = 1350;
let semilla = 3640;
const az = () => { semilla = (semilla + 0x6d2b79f5) | 0; let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const entre = (a, b) => a + az() * (b - a), elige = (l) => l[(az() * l.length) | 0];
const mezcla = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const LADRILLO = ["#f0703a", "#e25a2b", "#ff8a50", "#d24a24", "#f57f45", "#e8662f"], PINTADA = ["#ffc42e", "#ff5fa2", "#35c6b4", "#f7efe2", "#5b8cff", "#b98cff"];
const brillos = [];
const BRUMA = "#6b5488", s = [];
const r = (x, y, w, h, c, e = "") => s.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${c}"${e}/>`);

const hoyada = (x, k) => { const u = (x - 1230) / 1200; return -Math.pow(Math.abs(u), 1.7) * (300 - k * 210) + Math.sin(x / 170 + k * 9) * 12 * (1 + k); };
function casa(x, y, w, niebla) {
  const pisos = az() < 0.25 ? 3 : az() < 0.6 ? 2 : 1, h = w * (0.42 * pisos + 0.22);
  const tinte = (c) => mezcla(mezcla(c, "#2a1a3e", 0.52), BRUMA, niebla), muro = tinte(az() < 0.8 ? elige(LADRILLO) : elige(PINTADA)), sombra = mezcla(muro, "#3a1440", 0.42);
  const lado = w * 0.24, t = y - h, detalle = w > 40;
  r(x, t, w, h + w * 0.5, muro); r(x + w - lado, t, lado, h + w * 0.5, sombra);
  const techo = az();
  if (techo < 0.42) { // calamina a dos aguas
    const c = tinte(elige(["#c7d3ea", "#9fb1d6", "#d8452e", "#e9eefc"]));
    s.push(`<path d="M${x - w * 0.06} ${t + 1}L${x + w * 0.16} ${t - w * 0.24}H${x + w * 0.98}L${x + w * 1.06} ${t + 1}Z" fill="${c}"/>`);
    if (detalle) for (let i = 1; i < 7; i++) s.push(`<path d="M${x + w * (0.13 * i - 0.02)} ${t}L${x + w * (0.16 + 0.115 * i)} ${t - w * 0.24}" stroke="${mezcla(c, "#2a1a55", 0.25)}" stroke-width="${w * 0.014}"/>`);
  } else {
    r(x - w * 0.02, t - w * 0.05, w * 1.04, w * 0.07, mezcla(muro, "#ffffff", 0.16));
    if (techo < 0.72) for (const p of [0.06, 0.36, 0.66, 0.9]) { r(x + w * p, t - w * 0.22, w * 0.045, w * 0.18, tinte("#b9a9b8")); if (detalle) r(x + w * (p + 0.015), t - w * 0.32, w * 0.012, w * 0.12, "#4b2a3c"); } // columnas «para el otro piso»
    else if (techo < 0.88) { r(x + w * 0.2, t - w * 0.27, w * 0.2, w * 0.22, tinte("#1f6bff"), ` rx="${w * 0.03}"`); r(x + w * 0.24, t - w * 0.3, w * 0.12, w * 0.05, tinte("#134bc0")); }
    else if (detalle) { s.push(`<path d="M${x + w * 0.1} ${t - w * 0.2}Q${x + w * 0.4} ${t - w * 0.12} ${x + w * 0.74} ${t - w * 0.2}" stroke="#2a1a35" stroke-width="1.5" fill="none"/>`); ["#ff3d8b", "#fff", "#ffc400", "#35e03b"].forEach((c, i) => r(x + w * (0.18 + i * 0.13), t - w * 0.165, w * 0.09, w * 0.11, mezcla(c, "#2a1a3e", 0.4))); }
  }
  const cols = 2, vw = w * 0.17, vh = w * 0.2;
  for (let f = 0; f < pisos; f++) for (let c = 0; c < cols; c++) {
    const vx = x + w * (0.12 + c * 0.32), vy = t + w * (0.14 + f * 0.42), luz = az() < 0.34;
    if (detalle) r(vx - w * 0.02, vy - w * 0.02, vw + w * 0.04, vh + w * 0.04, mezcla(muro, "#ffffff", 0.22));
    r(vx, vy, vw, vh, luz ? mezcla(elige(["#ffd25e", "#ffb52e", "#ffe9a3"]), BRUMA, niebla * 0.35) : tinte("#20143a"));
    if (luz && az() < 0.16) brillos.push([vx + vw / 2, vy + vh, w * entre(0.5, 1.1)]);
    if (detalle) { r(vx + vw * 0.45, vy, vw * 0.1, vh, mezcla(muro, "#ffffff", 0.22)); if (az() < 0.2) r(vx - w * 0.02, vy + vh, vw + w * 0.04, w * 0.05, "#1c5a3a"); }
  }
}
function arbol(x, y, h, n) {
  const c = mezcla(elige(["#1c4a3a", "#23573f", "#173c36"]), BRUMA, n);
  r(x - h * 0.03, y - h * 0.3, h * 0.06, h * 0.6, "#4b2a3c");
  s.push(`<ellipse cx="${x}" cy="${y - h * 0.62}" rx="${h * 0.2}" ry="${h * 0.42}" fill="${c}"/><ellipse cx="${x - h * 0.05}" cy="${y - h * 0.68}" rx="${h * 0.1}" ry="${h * 0.3}" fill="${mezcla(c, "#ffffff", 0.07)}"/>`);
}
const NOCHE = "#2a1a3e", oscuro = (c, t = 0.5) => mezcla(c, NOCHE, t);
const FILAS = 17;
for (let f = 0; f < FILAS; f++) {
  const k = f / (FILAS - 1), y0 = 700 + Math.pow(k, 1.5) * 640, w0 = 25 + Math.pow(k, 1.7) * 118, niebla = 0.62 * (1 - k) ** 1.5;
  let ladera = `M0 ${H}`; for (let x = 0; x <= W; x += 40) ladera += `L${x} ${(y0 + hoyada(x, k)).toFixed(1)}`;
  s.push(`<path d="${ladera}L${W} ${H}Z" fill="${mezcla("#3a2146", BRUMA, niebla)}"/>`);
  for (let x = -w0; x < W + w0; ) {
    const w = w0 * entre(0.78, 1.25), y = y0 + hoyada(x + w / 2, k) + entre(0, w0 * 0.22);
    if (az() < 0.09) { arbol(x + w * 0.4, y + w * 0.1, w * 1.35, niebla); x += w * 0.7; } else { casa(x, y, w, niebla); x += w * entre(0.96, 1.12); }
  }
}
// Faroles: un punto de luz con halo
for (const [x, y, r0] of brillos) s.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r0.toFixed(0)}" fill="url(#f)"/>`);
const casas = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="f"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset=".25" stop-color="#ffab2e" stop-opacity=".4"/><stop offset="1" stop-color="#ff8a1e" stop-opacity="0"/></radialGradient></defs>${s.join("")}</svg>`);
const relieve = await sharp("herramientas/.cache/relieve.png").toBuffer();
const lienzo = await sharp({ create: { width: W, height: H, channels: 4, background: "#0000" } }).composite([{ input: relieve, top: 40, left: 0 }, { input: casas, top: 0, left: 0 }]).png().toBuffer();
for (const a of [2400, 1200]) {
  const i = sharp(lienzo).resize(a);
  const x = await i.clone().avif({ quality: 52, effort: 6 }).toFile(`public/img/la-paz-${a}.avif`), w = await i.clone().webp({ quality: 74 }).toFile(`public/img/la-paz-${a}.webp`);
  console.log(a, "avif", (x.size / 1024) | 0, "KB · webp", (w.size / 1024) | 0, "KB");
}

// Portada: el Illimani más alto y en blanco y negro, con las casas debajo; solo las ventanas encendidas conservan su color.
{
  const PH = 1240, suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const gris = async (entrada, tono, luces) => {
    const { data: d, info } = await sharp(entrada).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let p = 0; p < d.length; p += 4) {
      const [r, g, b] = [d[p], d[p + 1], d[p + 2]], v = tono(0.3 * r + 0.59 * g + 0.11 * b), w = luces ? suave(120, 185, r - b) * suave(185, 225, r) : 0;
      d[p] = v + (r - v) * w; d[p + 1] = v + (g - v) * w; d[p + 2] = v + (b - v) * w;
    }
    return sharp(d, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  };
  const monte = await sharp(relieve).resize(W, 1320, { fit: "fill" }).extract({ left: 0, top: 60, width: W, height: PH }).toBuffer();
  const barrio = await sharp(casas).extract({ left: 0, top: 0, width: W, height: PH - 120 }).toBuffer();
  const velo = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${PH}"><defs><linearGradient id="h"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".06"/><stop offset=".19" stop-color="#fff" stop-opacity=".45"/><stop offset=".32" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#h)"/></svg>`);
  const capas = [
    { input: await gris(monte, (v) => 255 * suave(30, 250, v) ** 0.95), top: 0, left: 0 },
    { input: await gris(barrio, (v) => 14 + v * 0.95, true), top: 120, left: 0 },
  ];
  const junto = await sharp({ create: { width: W, height: PH, channels: 4, background: "#0000" } }).composite(capas).png().toBuffer();
  const portada = await sharp(junto).composite([{ input: velo, blend: "dest-in" }]).png().toBuffer();
  for (const a of [800, 1600]) {
    const i = sharp(portada).resize(a);
    await i.clone().avif({ quality: 52 }).toFile(`public/img/illimani-${a}.avif`);
    await i.clone().webp({ quality: 74 }).toFile(`public/img/illimani-${a}.webp`);
  }
}
