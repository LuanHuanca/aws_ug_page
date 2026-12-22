import type { Color, Simbolo } from "./simbolos";

// Todo el contenido editable del sitio está aquí.
// Fuente: página pública del grupo en Meetup, consultada el 22 de diciembre de 2026.
export const MEETUP = "https://www.meetup.com/aws-user-group-la-paz/";
export const COMUNIDAD = { miembros: "1.164", desde: "julio de 2023" };

export type Charla = { titulo: string; persona?: string };
export type Evento = { titulo: string; inicio: string; fin: string; fecha: string; lugar: string; direccion?: string; mapa?: string; url: string; resumen?: string; charlas: Charla[]; simbolo: Simbolo; color: Color };

// Para anunciar un nuevo encuentro, agrégalo al principio. Al terminar, el sitio lo deja de mostrar como próximo.
export const EVENTOS: Evento[] = [
  {
    titulo: "Café con marraqueta en las nubes: edición navideña",
    inicio: "2026-12-22T19:00:00-04:00", fin: "2026-12-22T22:00:00-04:00", fecha: "Martes 22 de diciembre, 19:00",
    lugar: "Torre Azul", direccion: "Av. 20 de Octubre 2665, La Paz",
    mapa: "https://www.google.com/maps/search/?api=1&query=Torre+Azul&query_place_id=ChIJNUH-coogX5ER8yWah0sLbQA",
    url: `${MEETUP}events/317893739/`,
    resumen: "El último deploy del año, con café y panetón. Ven con gorrito, chompa navideña o lo que tengas a mano.",
    charlas: [{ titulo: "Orca: orquestación de agentes", persona: "Moisés Silva" }, { titulo: "AWS Architecture Challenge: el desafío de las cartas", persona: "Juan Jose Miranda" }],
    simbolo: "taza", color: "rosa",
  },
  {
    titulo: "Café con marraqueta en las nubes: Trick or beer",
    inicio: "2026-10-27T19:00:00-04:00", fin: "2026-10-27T22:00:00-04:00", fecha: "27 de octubre de 2026",
    lugar: "Sangre y Madera Café", url: `${MEETUP}events/317060565/`,
    charlas: [{ titulo: "Spec Driven Development con Kiro", persona: "Rodolfo Cantuta" }, { titulo: "Aprende a proteger tu cluster EKS... atacándolo", persona: "Sergio Guillen" }, { titulo: "Fue sin querer, queriendo: el arte de romper producción", persona: "Hardy Beltran" }],
    simbolo: "marraqueta", color: "amarillo",
  },
  {
    titulo: "AWS Community Day Bolivia 2026",
    inicio: "2026-08-29T08:00:00-04:00", fin: "2026-08-29T18:00:00-04:00", fecha: "29 de agosto de 2026",
    lugar: "Santa Cruz de la Sierra", url: `${MEETUP}events/316053059/`,
    charlas: [{ titulo: "El encuentro nacional, junto a los grupos de Santa Cruz, Cochabamba y Sucre" }],
    simbolo: "chakana", color: "verde",
  },
  {
    titulo: "DevOps en la nube de AWS y GitHub Actions",
    inicio: "2026-08-24T10:30:00-04:00", fin: "2026-08-24T12:30:00-04:00", fecha: "24 de agosto de 2026",
    lugar: "Universidad Privada Domingo Savio, Miraflores", url: `${MEETUP}events/316188061/`,
    charlas: [{ titulo: "Automatizar despliegues y asegurar entornos en AWS", persona: "Yamil Urbina" }],
    simbolo: "codigo", color: "azul",
  },
];

export type Linea = { id: string; linea: string; tema: string; tono: string; simbolo: Simbolo; texto: string; charla?: Charla };
export const LINEAS: Linea[] = [
  { id: "roja", linea: "Línea Roja", tema: "Arquitectura", tono: "#ff4238", simbolo: "chakana", texto: "Cómo diseñar infraestructura que escale, siga disponible y no cueste una fortuna.", charla: { titulo: "AWS Architecture Challenge", persona: "Juan Jose Miranda" } },
  { id: "amarilla", linea: "Línea Amarilla", tema: "DevOps", tono: "#ffc61a", simbolo: "rombo", texto: "Del commit a producción: pipelines, automatización y despliegues sin sustos.", charla: { titulo: "DevOps en la nube de AWS y GitHub Actions", persona: "Yamil Urbina" } },
  { id: "verde", linea: "Línea Verde", tema: "Seguridad", tono: "#3ddc4a", simbolo: "sol", texto: "Proteger lo que construyes, y aprender cómo lo atacarían.", charla: { titulo: "Aprende a proteger tu cluster EKS... atacándolo", persona: "Sergio Guillen" } },
  { id: "naranja", linea: "Línea Naranja", tema: "Inteligencia artificial", tono: "#ff7a1f", simbolo: "llama", texto: "Agentes, modelos y casos de uso contados por quienes ya los están probando.", charla: { titulo: "Orca: orquestación de agentes", persona: "Moisés Silva" } },
  { id: "morada", linea: "Línea Morada", tema: "Desarrollo", tono: "#b266ff", simbolo: "codigo", texto: "Escribir software pensado para la nube desde la primera línea.", charla: { titulo: "Spec Driven Development con Kiro", persona: "Rodolfo Cantuta" } },
  { id: "celeste", linea: "Línea Celeste", tema: "Datos", tono: "#4fb4ff", simbolo: "zampona", texto: "Big data y analítica: mover, ordenar y entender mucha información." },
];

export const PARTICIPAR: { titulo: string; texto: string; simbolo: Simbolo; color: Color }[] = [
  { titulo: "Ven a un encuentro", texto: "Confirma tu asistencia en Meetup y llega. Si es tu primera vez, avísanos y te presentamos.", simbolo: "taza", color: "naranja" },
  { titulo: "Da una charla", texto: "Un proyecto, un error que te enseñó algo, una demo. No hace falta ser experto.", simbolo: "zampona", color: "rosa" },
  { titulo: "Presta tu espacio", texto: "Buscamos oficinas, cafés y universidades con proyector y ganas de recibir gente.", simbolo: "cabina", color: "verde" },
  { titulo: "Súmate al equipo", texto: "Organizar, sacar fotos, recibir a la gente, difundir. Siempre falta una mano.", simbolo: "llama", color: "azul" },
];

export const PREGUNTAS = [
  { p: "¿Necesito saber AWS para ir?", r: "No. Hay charlas técnicas, pero también gente que recién empieza. Venir a escuchar y preguntar es una buena forma de arrancar." },
  { p: "¿Dónde se reúnen?", r: "En distintos lugares de La Paz: los últimos encuentros fueron en Torre Azul, en Sangre y Madera Café y en la Universidad Privada Domingo Savio. La dirección de cada uno está en Meetup." },
  { p: "¿Qué es eso del café con marraqueta?", r: "Nuestro formato favorito: una noche entre semana, charlas cortas y conversación, con café y marraqueta de por medio." },
  { p: "¿El grupo es parte de Amazon?", r: "No. Lo organizan voluntarios de La Paz. AWS apoya a grupos de usuarios como este en todo el mundo, pero no los opera." },
];
