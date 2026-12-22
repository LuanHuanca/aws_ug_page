import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const titular = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--titular", display: "swap" });
const texto = Hanken_Grotesk({ subsets: ["latin"], variable: "--texto", display: "swap" });
const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "AWS User Group La Paz | Comunidad de la nube en Bolivia";
const description = "Encuentros, charlas y talleres sobre AWS en La Paz, Bolivia. Más de mil personas aprendiendo y construyendo en la nube.";

export const metadata: Metadata = {
  metadataBase: new URL(url), title, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "AWS User Group La Paz", locale: "es_BO", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "AWS User Group La Paz" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b0b0d" };

export default function Raiz({ children }: { children: React.ReactNode }) {
  return <html lang="es-BO" className={`${titular.variable} ${texto.variable}`}><body>{children}</body></html>;
}
