// Paradas en líneas claras sobre una silueta translúcida, a partir de cada edificio. Lienzo de 240 × 170.
const rejilla = (x: number, y: number, c: number, f: number, dx: number, dy: number, w: number, h: number) =>
  Array.from({ length: c * f }, (_, i) => `M${x + (i % c) * dx} ${y + Math.floor(i / c) * dy}h${w}v${h}h${-w}Z`).join("");

/** Monoblock Central de la UMSA: torre escalonada sobre su base de piedra. */
const Umsa = () => (
  <>
    <path className="silueta" d="M8 160V118H76V108H84V32H94V18H146V32H156V108H164V118H232V160Z" />
    <path d="M94 32V108M146 32V108M76 108V160M164 108V160M84 108H156M94 26H146M120 18V3M120 4H136V12H120M100 160V124H140V160M110 124V160M120 124V160M130 124V160" />
    <path className="ventana" d={rejilla(102, 34, 4, 7, 9.7, 10, 6, 5) + rejilla(87, 40, 1, 7, 8, 10, 4, 5) + rejilla(149, 40, 1, 7, 8, 10, 4, 5) + rejilla(18, 128, 4, 1, 14, 1, 8, 16) + rejilla(174, 128, 4, 1, 14, 1, 8, 16)} />
  </>
);
/** Portal curvo de la UCB con la torre detrás. */
const Ucb = () => (
  <>
    <path className="silueta" d="M52 88V20Q52 12 60 12T68 20V22L128 10V92" /><path d="M68 22V90M68 36L128 24M56 24H64M56 34H64M56 44H64M56 54H64" />
    <path className="ventana" d={rejilla(76, 42, 5, 4, 10, 10, 5.5, 5)} />
    <path className="silueta" d="M10 94H24V160H10ZM86 104H101V160H86ZM138 96H154V160H138ZM214 66H234V160H214Z" /><path d="M32 104V150M40 105V150M48 106V150M56 107V150M28 118H60M28 136H60M162 92V150M171 88V150M180 84V150M189 80V150M158 108H193M158 130H193" />
    <path className="silueta fuerte" d="M0 74Q120 104 240 22V48Q120 122 0 94Z" /><circle className="silueta fuerte" cx="119" cy="66" r="12" /><path d="M119 58V74M113 63H125" />
    <path id="arco-ucb" d="M8 89Q120 113 236 42" stroke="none" /><text fontSize="11.5" fontWeight="800" textLength="222" lengthAdjust="spacingAndGlyphs"><textPath href="#arco-ucb">UNIVERSIDAD CATÓLICA BOLIVIANA</textPath></text>
  </>
);
/** Bloques de ladrillo de la UPB, fachada en cuadrícula y las siglas del jardín. */
const Upb = () => (
  <>
    <path className="silueta" d="M6 126V36H48V24H116V36H148V72H210V126Z" /><path d="M48 36V126M116 36V126M148 72V126M148 82H210M164 82V126M180 82V126M196 82V126M6 50H48M6 64H48M6 78H48M6 92H48M6 106H48M116 50H148M116 64H148M116 78H148M116 92H148M116 106H148" />
    <path className="ventana" d={rejilla(55, 38, 5, 4, 12, 17, 8, 11)} />
    <path className="silueta fuerte" d="M52 130Q126 118 196 130L204 162Q126 152 44 162Z" /><g transform="translate(80 143)"><circle r="10" /><path className="ventana" d="M-6 3Q-5-6 4-5Q-1-3 0 2Q3 2 6-3Q6 6-3 6Q-2 3 0 0" /></g><text x="98" y="153" fontSize="27" fontWeight="800">UPB</text>
  </>
);
/** Estación de teleférico de AWS Girls Bolivia: techo curvo, andén y la corona de Cloud Queens. */
const Girls = () => (
  <>
    <path className="silueta" d="M22 160V78H218V160Z" /><path d="M70 122V160M170 122V160M22 122H218M96 160V130H144V160M120 130V160" />
    <path className="ventana" d={rejilla(32, 130, 2, 1, 18, 1, 12, 20) + rejilla(178, 130, 2, 1, 18, 1, 12, 20)} />
    <path className="silueta fuerte" d="M4 80Q120 18 236 80V90H4Z" /><path d="M30 80Q120 36 210 80" />
    <path className="ventana" d="M98 36L94 8L108 20L120 2L132 20L146 8L142 36Z" />
    <path className="silueta fuerte" d="M34 90H206V120H34Z" /><text x="120" y="112" textAnchor="middle" fontSize="20" fontWeight="800" textLength="150" lengthAdjust="spacingAndGlyphs">AWS GIRLS</text>
  </>
);
const DIBUJO = { UMSA: Umsa, UCB: Ucb, UPB: Upb, "AWS Girls": Girls };
export function Estacion({ sigla }: { sigla: keyof typeof DIBUJO }) {
  const D = DIBUJO[sigla];
  return <svg className="edificio" viewBox="-2 0 244 164" aria-hidden="true"><D /></svg>;
}
