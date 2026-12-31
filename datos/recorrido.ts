// Recorrido del teleférico, en orden: 9 cabinas (encuentros del grupo), 3 paradas (grupos universitarios) y la parada final de AWS Girls Bolivia.
export type Parte =
  | { tipo: "cabina"; id: string; titulo: string; cuando: string; foto: string; tono: string }
  | { tipo: "parada"; sigla: "UMSA" | "UCB" | "UPB" | "AWS Girls"; nombre: string; logo: string; url: string };

const sbg = (s: string) => `https://www.meetup.com/aws-sbg-at-${s}/`;
export const RECORRIDO: Parte[] = [
  { tipo: "cabina", id: "296075062", titulo: "¡Despegue! El primero", cuando: "Septiembre 2023", foto: "/img/cabinas/grupo.webp", tono: "#ff4238" },
  { tipo: "cabina", id: "297121434", titulo: "Workshop Serverless", cuando: "Noviembre 2023", foto: "/img/cabinas/grupo.webp", tono: "#ffc61a" },
  { tipo: "cabina", id: "301207137", titulo: "Taller de Docker y ECS", cuando: "Junio 2024", foto: "/img/cabinas/301207137.webp", tono: "#3ddc4a" },
  { tipo: "parada", sigla: "UMSA", nombre: "Universidad Mayor de San Andrés", logo: "/img/grupos/umsa.svg", url: sbg("major-university-of-san-andres") },
  { tipo: "cabina", id: "311577103", titulo: "Cloudtober Fest", cuando: "Octubre 2025", foto: "/img/cabinas/311577103.webp", tono: "#b266ff" },
  { tipo: "cabina", id: "313791742", titulo: "Lambda + Golang", cuando: "Marzo 2026", foto: "/img/cabinas/313791742.webp", tono: "#4fb4ff" },
  { tipo: "cabina", id: "314295852", titulo: "Cloud Queens", cuando: "Abril 2026", foto: "/img/cabinas/314295852.webp", tono: "#ff4d9a" },
  { tipo: "parada", sigla: "UCB", nombre: "Universidad Católica Boliviana", logo: "/img/grupos/ucb.webp", url: sbg("bolivian-catholic-university-san-pablo") },
  { tipo: "cabina", id: "315290244", titulo: "AWS DevOps Bootcamp", cuando: "Junio y julio 2026", foto: "/img/cabinas/315290244.webp", tono: "#ff7a1f" },
  { tipo: "cabina", id: "316053059", titulo: "Community Day", cuando: "Agosto 2026", foto: "/img/cabinas/316053059.webp", tono: "#3ddc4a" },
  { tipo: "cabina", id: "317060565", titulo: "Café con marraqueta", cuando: "Octubre 2026", foto: "/img/cabinas/317060565.webp", tono: "#ff4238" },
  { tipo: "parada", sigla: "UPB", nombre: "Universidad Privada Boliviana", logo: "/img/grupos/upb.webp", url: sbg("bolivian-private-university-campus-fernando") },
  { tipo: "parada", sigla: "AWS Girls", nombre: "AWS Girls Bolivia", logo: "/img/grupos/girls.webp", url: "https://www.meetup.com/aws-girls-bolivia/" },
];
