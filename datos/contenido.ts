import type { Color, Simbolo } from "./simbolos";

// Todo el contenido editable del sitio está aquí.
// Fuente: página pública del grupo en Meetup, consultada el 22 de diciembre de 2026.
export const MEETUP = "https://www.meetup.com/aws-user-group-la-paz/";
export const WHATSAPP = "https://chat.whatsapp.com/CGW4VQS5gGnJjZlExjcGak";
export const YOUTUBE = "https://www.youtube.com/@AWSUserGroupLaPaz";
export const COMUNIDAD = { miembros: "1.164", desde: "julio de 2023" };

// Redondeadas hacia abajo con datos de Meetup del 31 de diciembre de 2026: 1.169 miembros, 44 encuentros y 1.423 inscripciones (32 de promedio).
export const METRICAS: { cifra: string; texto: string; color: string; simbolo: Simbolo }[] = [
  { cifra: "+1.000", texto: "inscritos en Meetup", color: "amarillo", simbolo: "sombrero" },
  { cifra: "+30", texto: "inscritos por encuentro, en promedio", color: "rosa", simbolo: "taza" },
  { cifra: "+40", texto: "encuentros desde 2023", color: "verde", simbolo: "cabina" },
];

export type Linea = { id: string; linea: string; tema: string; tono: string; simbolo: Simbolo; texto: string; charla?: { titulo: string; persona?: string; id: string } };
export const LINEAS: Linea[] = [
  { id: "roja", linea: "Línea Roja", tema: "Arquitectura", tono: "#ff4238", simbolo: "chakana", texto: "Cómo diseñar infraestructura que escale, siga disponible y no cueste una fortuna.", charla: { titulo: "AWS Architecture Challenge", id: "317893739", persona: "Juan Jose Miranda" } },
  { id: "amarilla", linea: "Línea Amarilla", tema: "DevOps", tono: "#ffc61a", simbolo: "rombo", texto: "Del commit a producción: pipelines, automatización y despliegues sin sustos.", charla: { titulo: "DevOps en la nube de AWS y GitHub Actions", id: "316188061", persona: "Yamil Urbina" } },
  { id: "verde", linea: "Línea Verde", tema: "Seguridad", tono: "#3ddc4a", simbolo: "sol", texto: "Proteger lo que construyes, y aprender cómo lo atacarían.", charla: { titulo: "Aprende a proteger tu cluster EKS... atacándolo", id: "317060565", persona: "Sergio Guillen" } },
  { id: "naranja", linea: "Línea Naranja", tema: "Inteligencia artificial", tono: "#ff7a1f", simbolo: "llama", texto: "Agentes, modelos y casos de uso contados por quienes ya los están probando.", charla: { titulo: "Orca: orquestación de agentes", id: "317893739", persona: "Moisés Silva" } },
  { id: "morada", linea: "Línea Morada", tema: "Desarrollo", tono: "#b266ff", simbolo: "codigo", texto: "Escribir software pensado para la nube desde la primera línea.", charla: { titulo: "Spec Driven Development con Kiro", id: "317060565", persona: "Rodolfo Catunta" } },
  { id: "celeste", linea: "Línea Celeste", tema: "Datos", tono: "#4fb4ff", simbolo: "zampona", texto: "Big data y analítica: mover, ordenar y entender mucha información.", charla: { titulo: "AWS en la práctica: OpenClaw y Data Lakes", id: "314342023" } },
];

export const PARTICIPAR: { titulo: string; texto: string; simbolo: Simbolo; color: Color }[] = [
  { titulo: "Ven a un encuentro", texto: "Confirma tu asistencia en Meetup y llega. Si es tu primera vez, avísanos y te presentamos.", simbolo: "taza", color: "naranja" },
  { titulo: "Da una charla", texto: "Un proyecto, un error que te enseñó algo, una demo. No hace falta ser experto.", simbolo: "zampona", color: "rosa" },
  { titulo: "Presta tu espacio", texto: "Buscamos oficinas, cafés y universidades con proyector y ganas de recibir gente.", simbolo: "cabina", color: "verde" },
  { titulo: "Súmate al equipo", texto: "Organizar, sacar fotos, recibir a la gente, difundir. Siempre falta una mano.", simbolo: "llama", color: "azul" },
];

export const PREGUNTAS = [
  { p: "¿Necesito saber AWS para ir?", r: "No. Hay charlas técnicas, pero también gente que recién empieza. Venir a escuchar y preguntar es una buena forma de arrancar." },
  { p: "¿Dónde se reúnen?", r: "En distintos lugares de La Paz: los últimos encuentros fueron en Torre Azul, en Sangre y Madera Café y en la Universidad Privada Domingo Savio. La dirección de cada uno está en Meetup. También hacemos charlas en línea." },
  { p: "¿Qué es eso del café con marraqueta?", r: "Nuestro formato favorito: una noche entre semana, charlas cortas y conversación, con café y marraqueta de por medio." },
  { p: "¿El grupo es parte de Amazon?", r: "No. Lo organizan voluntarios de La Paz. AWS apoya a grupos de usuarios como este en todo el mundo, pero no los opera." },
];
