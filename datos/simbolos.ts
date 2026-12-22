// Símbolos propios, dibujados en 100 × 100 y rellenos con regla «evenodd».
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const rayos = Array.from({ length: 8 }, (_, i) => c(50 + 36 * Math.cos((i * Math.PI) / 4), 50 + 36 * Math.sin((i * Math.PI) / 4), 8)).join("");

export const SIMBOLOS = {
  montana: "M6 80L28 32L39 46L53 20L66 42L75 34L94 80Z",
  chakana: `M38 10H62V24H76V38H90V62H76V76H62V90H38V76H24V62H10V38H24V24H38Z${c(50, 50, 12)}`,
  cabina: "M10 12H90V20H54V32H72a14 14 0 0 1 14 14V74a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14V46a14 14 0 0 1 14-14H46V20H10ZM25 44V62H46V44ZM54 44V62H75V44Z",
  taza: "M12 38H70V44H76a14 14 0 0 1 0 28H69A20 20 0 0 1 50 86H32A20 20 0 0 1 12 66ZM70 53V63H76a5 5 0 0 0 0-10ZM25 12H34V28H25ZM47 12H56V28H47Z",
  marraqueta: "M6 50C6 28 24 20 38 27C46 31 54 31 62 27C76 20 94 28 94 50S76 80 62 73C54 69 46 69 38 73C24 80 6 72 6 50ZM20 46C38 53 62 53 80 46V52C62 62 38 62 20 52Z",
  sol: c(50, 50, 20) + rayos,
  llama: "M22 88V38H18V14H27V22H34V14H42V28H52V37H40V50H78L88 42V60L80 64V88H70V68H33V88Z",
  nube: "M28 78a19 19 0 0 1-3-38a25 25 0 0 1 48-6a22 22 0 0 1 1 44Z",
  rombo: "M50 6L94 50L50 94L6 50ZM50 30L30 50L50 70L70 50Z",
  sombrero: "M26 58V44a24 24 0 0 1 48 0V58ZM8 64H92V70a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8Z",
  zampona: "M12 14H25V88H12ZM29 14H42V76H29ZM46 14H59V64H46ZM63 14H76V52H63ZM80 14H93V42H80ZM25 24H29V34H25ZM42 24H46V34H42ZM59 24H63V34H59ZM76 24H80V34H76Z",
  codigo: "M34 22L43 31L25 50L43 69L34 78L6 50ZM66 22L94 50L66 78L57 69L75 50L57 31Z",
} as const;

export type Simbolo = keyof typeof SIMBOLOS;
export const COLORES = { naranja: "#ff5a1f", rosa: "#ff4d9a", violeta: "#b266ff", azul: "#3b82ff", verde: "#3ddc4a", amarillo: "#ffc61a", blanco: "#ffffff" } as const;
export type Color = keyof typeof COLORES;
