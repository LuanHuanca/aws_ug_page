import ENCUENTROS from "@/datos/encuentros.json";
import { MEETUP } from "@/datos/contenido";
import { RECORRIDO } from "@/datos/recorrido";
import { Cholita, Dev, Llamita } from "./Pasajeros";

// El cable va recto en cada tramo, así la posición de cada cabina se calcula aquí sin JavaScript en el navegador.
type P = [number, number];
const recta = (a: P, b: P) => (x: number): P => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];

const ANCHO = 1240, ALTO = 700;
const f1 = recta([-400, 22], [1010, 72]), f2 = recta([1010, 262], [230, 304]), f3 = recta([230, 494], [1160, 530]);
const CABLE = `M-400 22L1010 72C1215 80 1215 254 1010 262L230 304C25 314 25 486 230 494L1160 530`;
const GRANDE: P[] = [f1(160), f1(470), f1(780), [1164, 118], f2(925), f2(620), f2(315), [76, 350], f3(330), f3(640), f3(925), [1164, 480]];

const ANCHO_M = 360, PASO = 190, ALTO_M = 6 * PASO + 6;
const CHICO: P[] = RECORRIDO.map((_, i) => { const f = i >> 1, izq = (i % 2 === 0) === (f % 2 === 0); return [izq ? 94 : 266, f * PASO + 16 + (i % 2) * 8]; });
const CABLE_M = Array.from({ length: 6 }, (_, f) => {
  const y = f * PASO + 16, d = f % 2 === 0, [a, b] = d ? [94, 266] : [266, 94], fuera = d ? 372 : -12;
  return `${f ? "" : `M-30 ${y - 6}L`}${a} ${y}L${b} ${y + 8}${f < 5 ? `C${fuera} ${y + 13} ${fuera} ${y + PASO - 5} ${b} ${y + PASO}L` : ""}`;
}).join("");

function Cable({ d, w, h, clase, k }: { d: string; w: number; h: number; clase: string; k: number }) {
  return (
    <svg className={`cable ${clase}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path d={d} className="retorno" transform={`translate(0 ${-7 * k})`} /><path d={d} />
      {[Cholita, Llamita, Dev].map((Quien, i) => (
        <g key={i} className="viajera"><animateMotion dur="75s" begin={`${i * -25 - 6}s`} repeatCount="indefinite" path={d} />
          <g transform={`translate(0 ${-7 * k}) scale(${0.3 * k})`}><path d="M0 0V50" stroke="#3a3350" strokeWidth="9" /><rect x="-56" y="48" width="112" height="112" rx="28" fill="#fff" /><rect x="-44" y="60" width="88" height="66" rx="16" fill="#bfe6ff" /><g transform="translate(0 66)"><Quien x={0} /></g><rect x="-56" y="126" width="112" height="34" rx="14" fill="#3a3350" /></g>
        </g>
      ))}
    </svg>
  );
}

export function Vibora() {
  return (
    <section className="vibora" id="eventos">
      <div className="ancho vibora-titulo">
        <h2>Nuestro recorrido</h2>
        <p className="grande">Cada cabina es un encuentro del grupo. Cada parada, la comunidad de una universidad.</p>
      </div>
      <div className="linea-tele">
        <Cable d={CABLE} w={ANCHO} h={ALTO} clase="de-grande" k={1} />
        <Cable d={CABLE_M} w={ANCHO_M} h={ALTO_M} clase="de-chico" k={0.8} />
        <ol>
          {RECORRIDO.map((p, i) => {
            const pos = { "--x": `${(GRANDE[i][0] / ANCHO) * 100}%`, "--y": `${(GRANDE[i][1] / ALTO) * 100}%`, "--mx": `${(CHICO[i][0] / ANCHO_M) * 100}%`, "--my": `${(CHICO[i][1] / ALTO_M) * 100}%`, "--d": `${(i % 5) * -0.9}s` } as React.CSSProperties;
            return p.tipo === "cabina" ? (
              <li key={p.id} style={pos}>
                <a href={`${MEETUP}events/${p.id}/`}>
                  <span className="cab" style={{ "--tono": p.tono } as React.CSSProperties}><img src={`/img/encuentros/${p.id}.webp`} alt="" width={480} height={270} loading="lazy" decoding="async" /></span>
                  <strong>{p.titulo}</strong><small>{p.cuando}</small>
                </a>
              </li>
            ) : (
              <li key={p.sigla} style={pos} className="estacion">
                <a href={p.url}>
                  <img src={p.logo} alt="" width={240} height={240} loading="lazy" decoding="async" />
                  <span className="cartel"><strong>Parada {p.sigla}</strong><small>{p.nombre}</small></span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <picture className="ciudad">
        <source type="image/avif" srcSet="/img/la-paz-1200.avif 1200w, /img/la-paz-2400.avif 2400w" sizes="(max-width: 700px) 800px, 100vw" />
        <img src="/img/la-paz-1200.webp" srcSet="/img/la-paz-1200.webp 1200w, /img/la-paz-2400.webp 2400w" sizes="(max-width: 700px) 800px, 100vw" width={2400} height={1350} alt="Ilustración de La Paz con el Illimani nevado al fondo" loading="lazy" decoding="async" />
      </picture>
      <div className="todos"><details className="ancho"><summary>Ver los {ENCUENTROS.length} encuentros</summary>
        <ol>{ENCUENTROS.map((e) => <li key={e.id}><time dateTime={e.fecha}>{FECHA.format(new Date(e.fecha))}</time><a href={`${MEETUP}events/${e.id}/`}>{e.titulo}</a></li>)}</ol>
      </details></div>
    </section>
  );
}
const FECHA = new Intl.DateTimeFormat("es-BO", { month: "short", year: "numeric", timeZone: "UTC" });
