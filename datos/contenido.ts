import type { Color, Simbolo } from "./simbolos";

// Todo el contenido editable del sitio está aquí.
// Fuente: página pública del grupo en Meetup, consultada el 22 de diciembre de 2026.
export const MEETUP = "https://www.meetup.com/aws-user-group-la-paz/";
export const WHATSAPP = "https://chat.whatsapp.com/CGW4VQS5gGnJjZlExjcGak";
export const YOUTUBE = "https://www.youtube.com/@AWSUserGroupLaPaz";
export const COMUNIDAD = { miembros: "1.164", desde: "julio de 2023" };

export const TEMAS: { tema: string; simbolo: Simbolo; color: Color }[] = [
  { tema: "Arquitectura", simbolo: "chakana", color: "naranja" },
  { tema: "DevOps", simbolo: "rombo", color: "rosa" },
  { tema: "Seguridad", simbolo: "sol", color: "verde" },
  { tema: "Inteligencia artificial", simbolo: "llama", color: "azul" },
  { tema: "Desarrollo", simbolo: "codigo", color: "violeta" },
  { tema: "Datos", simbolo: "zampona", color: "amarillo" },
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
