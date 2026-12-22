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

// Escritorio: tres filas de tres cabinas. Las curvas empiezan donde la onda es horizontal.
const ANCHO = 1240, ALTO = 800, L = 300, A = 24, Y = [40, 306, 572];
const CABLE = `M${onda(-880, 1070, Y[0], 170, L, A)}C1205 ${Y[0] + A} 1205 ${Y[1] - A} 1070 ${Y[1] - A}L${onda(1070, 170, Y[1], 320, L, A)}C35 ${Y[1] - A} 35 ${Y[2] - A} 170 ${Y[2] - A}L${onda(170, 1070, Y[2], 320, L, A)}L1140 ${Y[2] - 10}`;
const GRANDE: P[] = [[170, Y[0] + A], [470, Y[0] + A], [770, Y[0] + A], [1138, 104], [920, Y[1] + A], [620, Y[1] + A], [320, Y[1] + A], [102, 368], [320, Y[2] + A], [620, Y[2] + A], [920, Y[2] + A], [1138, Y[2] - 22]];

// Celular: seis filas de dos.
const ANCHO_M = 360, PASO = 212, AM = 9, ALTO_M = 6 * PASO + 4;
const fila = (f: number) => f * PASO + 16;
const CHICO: P[] = RECORRIDO.map((p, i) => { const f = i >> 1, izq = (i % 2 === 0) === (f % 2 === 0); return [izq ? 94 : 266, fila(f) + AM + (p.tipo === "parada" ? 10 : 0)]; });
const CABLE_M = "M" + Array.from({ length: 6 }, (_, f) => {
  const d = f % 2 === 0, [a, b] = d ? [94, 266] : [266, 94], fuera = d ? 368 : -8;
  return `${onda(f ? a : -78, b, fila(f), 94, 172, AM)}${f < 5 ? `C${fuera} ${fila(f) + AM} ${fuera} ${fila(f + 1) + AM} ${b} ${fila(f + 1) + AM}L` : ""}`;
}).join("");

const Cable = ({ d, w, h, clase }: { d: string; w: number; h: number; clase: string }) => (
  <svg className={`cable ${clase}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><path d={d} className="retorno" transform="translate(0 -8)" /><path d={d} /></svg>
);

export function Vibora() {
  return (
    <section className="vibora" id="recorrido">
      <div className="ancho vibora-titulo">
        <div><h2>Nuestro recorrido</h2><p className="grande">Cada cabina es un encuentro del grupo. Cada parada, la comunidad de una universidad.</p></div>
        <a className="boton claro" href="/encuentros/">Ver los {ENCUENTROS.length} encuentros</a>
      </div>
      <div className="linea-tele">
        <Cable d={CABLE} w={ANCHO} h={ALTO} clase="de-grande" />
        <Cable d={CABLE_M} w={ANCHO_M} h={ALTO_M} clase="de-chico" />
        <ol>
          {RECORRIDO.map((p, i) => {
            const pos = { "--x": `${(GRANDE[i][0] / ANCHO) * 100}%`, "--y": `${(GRANDE[i][1] / ALTO) * 100}%`, "--mx": `${(CHICO[i][0] / ANCHO_M) * 100}%`, "--my": `${(CHICO[i][1] / ALTO_M) * 100}%` } as React.CSSProperties;
            return p.tipo === "cabina" ? (
              <li key={p.id} style={pos}><a href={`${MEETUP}events/${p.id}/`}><Cabina n={i} tono={p.tono} /><strong>{p.titulo}</strong><small>{p.cuando}</small></a></li>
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
