export const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Llama a `arranca` cuando el elemento está por entrar en pantalla, para no cargar trabajo al abrir la página. */
export function alAcercarse(el: Element, arranca: () => () => void) {
  let limpia = () => {};
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); limpia = arranca(); } }, { rootMargin: "800px" });
  io.observe(el);
  return () => { io.disconnect(); limpia(); };
}

/** Bucle de animación que solo corre mientras el elemento está en pantalla. */
export function bucleVisible(el: Element, cuadro: (dt: number, t: number) => void) {
  let id = 0, antes = 0;
  const paso = (t: number) => { const dt = Math.min(0.033, (t - antes) / 1000 || 0.016); antes = t; cuadro(dt, t / 1000); id = requestAnimationFrame(paso); };
  const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting) { antes = performance.now(); id = requestAnimationFrame(paso); } });
  io.observe(el);
  return () => { io.disconnect(); cancelAnimationFrame(id); };
}
