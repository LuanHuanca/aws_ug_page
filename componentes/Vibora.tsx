import ENCUENTROS from "@/datos/encuentros.json";
import { MEETUP } from "@/datos/contenido";
import { RECORRIDO } from "@/datos/recorrido";
import { Estacion } from "./Estaciones";
import { Cabina, Cholita, Dev, Llamita } from "./Pasajeros";

type P = [number, number];
type Tramo = { x: number[]; y: number }; // columnas de las tres cabinas, en orden de bajada, y altura de la primera
type Trazo = { ancho: number; alto: number; tramos: Tramo[]; caida: number; onda: number; antes: number; despues: number; giro: number; paradas: P[]; final: number; fin?: (x: number, y: number) => string };
/** El cable baja en diagonal de lado a lado; cuelga un poco en cada cabina y sube en cada torre. Las paradas van en las vueltas. */
function trazar({ ancho, alto, tramos, caida, onda, antes, despues, giro, paradas, final, fin }: Trazo) {
  const y = (t: Tramo, x: number) => t.y + (x - t.x[0]) * Math.sign(t.x[1] - t.x[0]) * caida + onda * Math.cos((2 * Math.PI * (x - t.x[0])) / (t.x[1] - t.x[0]));
  const n = (v: number) => v.toFixed(1);
  let d = "M";
  tramos.forEach((t, f) => {
    const L = t.x[1] - t.x[0], m = Math.sign(L), a = t.x[0] - L * (f ? antes : 4), b = t.x[2] + L * (f < 2 ? despues : final), pasos = Math.round(Math.abs((b - a) / L) * 16);
    d += Array.from({ length: pasos + 1 }, (_, i) => { const x = a + ((b - a) * i) / pasos; return `${n(x)} ${n(y(t, x))}`; }).join("L");
    const s = tramos[f + 1];
    if (!s) { d += fin?.(b, y(t, b)) ?? ""; return; }
    const c = s.x[0] - (s.x[1] - s.x[0]) * antes, g = giro * caida * 0.6;
    d += `C${n(b + m * giro)} ${n(y(t, b) + g)} ${n(c + m * giro)} ${n(y(s, c) - g)} ${n(c)} ${n(y(s, c))}L`;
  });
  const pos: P[] = RECORRIDO.map((_, i) => { if (i === 12) return paradas[3]; const t = tramos[i >> 2], c = i % 4; return c === 3 ? paradas[i >> 2] : [t.x[c], y(t, t.x[c])]; });
  const torres = tramos.flatMap((t) => [0, 1].map((c): P => { const x = (t.x[c] + t.x[c + 1]) / 2; return [x, y(t, x)]; }));
  return { d, pos, torres, ancho, alto };
}
const GRANDE = trazar({
  ancho: 1440, alto: 1700, caida: 0.255, onda: 12, antes: 0.5, despues: 1.5, giro: 150,
  tramos: [{ x: [250, 500, 750], y: 388 }, { x: [1040, 805, 570], y: 697 }, { x: [420, 685, 950], y: 1034 }],
  paradas: [[1280, 566], [130, 872], [1290, 1196], [720, 1500]], final: 1.02, fin: (x, y) => `C${x + 190} ${y + 50} ${x + 170} ${y + 170} ${x - 60} ${y + 205}Q${x - 260} ${y + 235} 760 1560`,
});
const CHICO = trazar({
  ancho: 360, alto: 1840, caida: 0.525, onda: 7, antes: 0, despues: 0, giro: 80,
  tramos: [{ x: [62, 180, 298], y: 335 }, { x: [298, 180, 62], y: 760 }, { x: [62, 180, 298], y: 1185 }],
  paradas: [[258, 636], [102, 1056], [258, 1486], [104, 1690]], final: 0, fin: (x, y) => `C${x + 78} ${y + 40} ${x + 78} ${y + 150} 306 ${y + 206}C306 ${y + 370} 210 ${y + 340} 120 1735`,
});

/** Torre con su travesaño y poleas, plantada entre las casas. */
const Torre = ({ x, y, k }: { x: number; y: number; k: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-5 6H5L9 200H-9Z" fill="#b4b8cd" /><path d="M1 6H5L9 200H1Z" fill="#7f849f" /><path d="M-17 198H17V212H-17Z" fill="#5d6180" /><path d="M-26 8H26L20 16H-20Z" fill="#a9adc4" /><path d="M-26 8H26" stroke="#e3e6f2" strokeWidth="2" />
    {[-21, -10.5, 10.5, 21].map((c) => <g key={c}><circle cx={c} cy="4.5" r="4.5" fill="#2a2740" /><circle cx={c} cy="4.5" r="1.8" fill="#c3c7da" /></g>)}
  </g>
);
const Cable = ({ t, k, clase }: { t: ReturnType<typeof trazar>; k: number; clase: string }) => (
  <svg className={`cable ${clase}`} viewBox={`0 0 ${t.ancho} ${t.alto}`} preserveAspectRatio="none" aria-hidden="true">
    <path d={t.d} className="retorno" transform={`translate(0 ${-9 * k})`} />
    {t.torres.map(([x, y]) => <Torre key={`${x}-${y}`} x={x} y={y} k={k} />)}
    <path d={t.d} id={clase} />
  </svg>
);
/** Cabinas pequeñas que viajan sin parar por el cable de retorno. Van en su propio SVG: el del cable lleva sombra y repintarla en cada cuadro es caro. */
const Viajeras = ({ t, k, clase }: { t: ReturnType<typeof trazar>; k: number; clase: string }) => (
  <svg className={`cable viajeras ${clase}`} viewBox={`0 0 ${t.ancho} ${t.alto}`} preserveAspectRatio="none" aria-hidden="true">
    {[Cholita, Llamita, Dev, Cholita].map((Quien, i) => (
      <g key={i}><animateMotion dur="80s" begin={`${i * -20 - 8}s`} repeatCount="indefinite"><mpath href={`#${clase}`} /></animateMotion>
        <g transform={`translate(0 ${-9 * k}) scale(${0.36 * k})`}><path d="M0 0V50" stroke="#2a2740" strokeWidth="9" /><rect x="-56" y="48" width="112" height="112" rx="28" fill="#fff" /><rect x="-44" y="60" width="88" height="66" rx="16" fill="#bfe6ff" /><g transform="translate(0 66)"><Quien x={0} /></g><rect x="-56" y="126" width="112" height="34" rx="14" fill={["#ff5a1f", "#3ddc4a", "#ff4d9a", "#ffc61a"][i]} /></g>
      </g>
    ))}
  </svg>
);

export function Vibora() {
  return (
    <section className="vibora" id="recorrido">
      <picture className="ciudad">
        <source media="(max-width: 860px)" type="image/avif" srcSet="/img/recorrido-movil-800.avif" />
        <source media="(max-width: 860px)" type="image/webp" srcSet="/img/recorrido-movil-800.webp" />
        <source type="image/avif" srcSet="/img/recorrido-1200.avif 1200w, /img/recorrido-2000.avif 2000w" sizes="100vw" />
        <img src="/img/recorrido-1200.webp" srcSet="/img/recorrido-1200.webp 1200w, /img/recorrido-2000.webp 2000w" sizes="100vw" width={2400} height={2400} alt="Ilustración de La Paz al atardecer: casas de colores en la ladera y el Illimani nevado al fondo" loading="lazy" decoding="async" />
      </picture>
      <div className="ancho vibora-titulo">
        <div><h2>Nuestro recorrido</h2><p className="grande">Cada cabina es un encuentro del grupo. Cada parada, una comunidad hermana: las universidades y AWS Girls Bolivia.</p></div>
        <a className="boton claro" href="/encuentros/">Ver los {ENCUENTROS.length} encuentros</a>
      </div>
      <div className="linea-tele">
        <Cable t={GRANDE} k={1} clase="de-grande" />
        <Cable t={CHICO} k={0.5} clase="de-chico" />
        <Viajeras t={GRANDE} k={1} clase="de-grande" />
        <Viajeras t={CHICO} k={0.62} clase="de-chico" />
        <ol>
          {RECORRIDO.map((p, i) => {
            const [x, y] = GRANDE.pos[i], [mx, my] = CHICO.pos[i];
            // --s: las cabinas crecen un poco al bajar, porque se acercan
            const pos = { "--x": `${(x / GRANDE.ancho) * 100}%`, "--y": `${(y / GRANDE.alto) * 100}%`, "--mx": `${(mx / CHICO.ancho) * 100}%`, "--my": `${(my / CHICO.alto) * 100}%`, "--s": [0.92, 1, 1.12][i >> 2], "--d": `${(i % 5) * -0.9}s` } as React.CSSProperties;
            return p.tipo === "cabina" ? (
              <li key={p.id} style={pos}><a href={`${MEETUP}events/${p.id}/`}><Cabina n={i} tono={p.tono} foto={p.foto} /><span className="rotulo"><strong>{p.titulo}</strong><small>{p.cuando}</small></span></a></li>
            ) : (
              <li key={p.sigla} style={pos} className="estacion"><a href={p.url}><Estacion sigla={p.sigla} /><span className="rotulo"><img src={p.logo} alt="" width={48} height={48} loading="lazy" /><strong>Parada {p.sigla}</strong></span></a></li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
