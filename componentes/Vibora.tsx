import ENCUENTROS from "@/datos/encuentros.json";
import { MEETUP } from "@/datos/contenido";
import { RECORRIDO } from "@/datos/recorrido";
import { Estacion } from "./Estaciones";
import { Cabina } from "./Pasajeros";

type P = [number, number];
/** Tramo ondulado: el punto más bajo de cada onda cae justo en una cabina (x0 + k·largo). */
const onda = (x1: number, x2: number, y: number, x0: number, largo: number, alto: number) => {
  const n = Math.ceil(Math.abs(x2 - x1) / (largo / 16));
  return Array.from({ length: n + 1 }, (_, i) => { const x = x1 + ((x2 - x1) * i) / n; return `${x.toFixed(1)} ${(y + alto * Math.cos((2 * Math.PI * (x - x0)) / largo)).toFixed(1)}`; }).join("L");
};

/** Reparte las 12 partes en filas que van y vuelven, y traza un solo cable continuo por todas. */
function trazar({ ancho, col, x0, paso, alto, onda: a, giro }: { ancho: number; col: number; x0: number; paso: number; alto: number; onda: number; giro: number }) {
  const filas = RECORRIDO.length / col, y = (f: number) => 30 + f * alto, xf = x0 + paso * (col - 1);
  const pos: P[] = RECORRIDO.map((_, i) => { const f = Math.floor(i / col), c = i % col; return [f % 2 ? xf - c * paso : x0 + c * paso, y(f) + a]; });
  let d = "M";
  for (let f = 0; f < filas; f++) {
    const [a1, b1] = f % 2 ? [xf, x0] : [x0, xf], s = f % 2 ? -1 : 1, ultima = f === filas - 1;
    d += onda(f ? a1 : a1 - paso * 8, ultima ? b1 + s * paso * 8 : b1, y(f), x0, paso, a);
    if (!ultima) d += `C${b1 + s * giro} ${y(f) + a} ${b1 + s * giro} ${y(f + 1) + a} ${b1} ${y(f + 1) + a}L`;
  }
  // Una torre en la cresta que queda entre cada par de columnas
  const torres: P[] = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < col - 1; c += col > 3 ? 2 : 1) torres.push([x0 + paso * (c + 0.5), y(f) - a]);
  return { d, pos, torres, ancho, alto: filas * alto };
}
const GRANDE = trazar({ ancho: 1240, col: 6, x0: 104, paso: 198, alto: 262, onda: 15, giro: 176 });
const CHICO = trazar({ ancho: 360, col: 3, x0: 62, paso: 118, alto: 188, onda: 8, giro: 82 });

/** Torre con su travesaño y poleas; el poste se desvanece hacia abajo. */
const Torre = ({ x, y, k }: { x: number; y: number; k: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-4.5 6H4.5L7 170H-7Z" fill={`url(#poste-${k === 1 ? "de-grande" : "de-chico"})`} /><path d="M-26 8H26L20 16H-20Z" fill="#a9adc4" /><path d="M-26 8H26" stroke="#e3e6f2" strokeWidth="2" />
    {[-21, -10.5, 10.5, 21].map((c) => <g key={c}><circle cx={c} cy="4.5" r="4.5" fill="#2a2740" /><circle cx={c} cy="4.5" r="1.8" fill="#c3c7da" /></g>)}
  </g>
);
const Cable = ({ t, k, clase }: { t: ReturnType<typeof trazar>; k: number; clase: string }) => (
  <svg className={`cable ${clase}`} viewBox={`0 0 ${t.ancho} ${t.alto}`} preserveAspectRatio="none" aria-hidden="true">
    <linearGradient id={`poste-${clase}`} x2="0" y2="1"><stop stopColor="#c3c7da" /><stop offset=".55" stopColor="#8a8fab" /><stop offset="1" stopColor="#8a8fab" stopOpacity="0" /></linearGradient>
    <path d={t.d} className="retorno" transform={`translate(0 ${-9 * k})`} />
    {t.torres.map(([x, y]) => <Torre key={`${x}-${y}`} x={x} y={y} k={k} />)}
    <path d={t.d} />
  </svg>
);

export function Vibora() {
  return (
    <section className="vibora" id="recorrido">
      <div className="ancho vibora-titulo">
        <div><h2>Nuestro recorrido</h2><p className="grande">Cada cabina es un encuentro del grupo. Cada parada, la comunidad de una universidad.</p></div>
        <a className="boton claro" href="/encuentros/">Ver los {ENCUENTROS.length} encuentros</a>
      </div>
      <div className="linea-tele">
        <Cable t={GRANDE} k={1} clase="de-grande" />
        <Cable t={CHICO} k={0.5} clase="de-chico" />
        <ol>
          {RECORRIDO.map((p, i) => {
            const [x, y] = GRANDE.pos[i], [mx, my] = CHICO.pos[i];
            const pos = { "--x": `${(x / GRANDE.ancho) * 100}%`, "--y": `${(y / GRANDE.alto) * 100}%`, "--mx": `${(mx / CHICO.ancho) * 100}%`, "--my": `${(my / CHICO.alto) * 100}%` } as React.CSSProperties;
            return p.tipo === "cabina" ? (
              <li key={p.id} style={pos}><a href={`${MEETUP}events/${p.id}/`}><Cabina n={i} tono={p.tono} foto={p.foto} /><strong>{p.titulo}</strong><small>{p.cuando}</small></a></li>
            ) : (
              <li key={p.sigla} style={pos} className="estacion"><a href={p.url}><Estacion sigla={p.sigla} /><span className="cartel"><img src={p.logo} alt="" width={48} height={48} loading="lazy" /><span><strong>Parada {p.sigla}</strong><small>Student Builder Group</small></span></span></a></li>
            );
          })}
        </ol>
      </div>
      <picture className="ciudad">
        <source type="image/avif" srcSet="/img/la-paz-1200.avif 1200w, /img/la-paz-2400.avif 2400w" sizes="(max-width: 700px) 800px, 100vw" />
        <img src="/img/la-paz-1200.webp" srcSet="/img/la-paz-1200.webp 1200w, /img/la-paz-2400.webp 2400w" sizes="(max-width: 700px) 800px, 100vw" width={2400} height={1350} alt="Ilustración de La Paz al atardecer, con las casas iluminadas y el Illimani nevado al fondo" loading="lazy" decoding="async" />
      </picture>
    </section>
  );
}
