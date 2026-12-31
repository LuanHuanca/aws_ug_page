const DIBUJO = <image href="/img/micro.webp" width="1600" height="800" />;

/** Aro que gira sobre la llanta: el mismo dibujo, recortado en círculo. */
const Aro = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><g className="rueda"><g clipPath="url(#aro)"><g transform={`translate(${-x} ${-y})`}>{DIBUJO}</g></g></g></g>
);

/** Franja con el micro cruzando sin parar. Al pasar el mouse por encima, saluda. */
export function Micro() {
  return (
    <div className="calle" aria-hidden="true">
      <div className="micro">
        <span className="globo">¡Esquina, bajo!</span>
        <svg viewBox="0 0 1600 800">
          <clipPath id="aro"><circle r="50" /></clipPath>
          <g className="carroceria">
            {/* bandera de Bolivia en la trompa: ondea hacia atrás */}
            <path d="M1491 430V52" stroke="#141414" strokeWidth="11" strokeLinecap="round" />
            <g className="bandera"><path d="M1488 60q-45-22-90 0t-90 0V100q45 22 90 0t90 0Z" fill="#d52b1e" /><path d="M1488 100q-45-22-90 0t-90 0V140q45 22 90 0t90 0Z" fill="#f9e300" /><path d="M1488 140q-45-22-90 0t-90 0V180q45 22 90 0t90 0Z" fill="#007934" /><path d="M1488 60q-45-22-90 0t-90 0V180q45 22 90 0t90 0Z" fill="none" stroke="#141414" strokeWidth="6" /></g>
            {DIBUJO}<Aro x={498} y={698} /><Aro x={1361} y={694} />
          </g>
        </svg>
        <i className="humo" /><i className="humo dos" />
      </div>
    </div>
  );
}
