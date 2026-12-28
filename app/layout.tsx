import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL("https://diesaldano.com.ar"),
  title: {
    default: "Diego Saldaño — Software Engineer · AI · Product",
    template: "%s — Diego Saldaño"
  },
  description:
    "Portfolio profesional de Diego Saldaño. Ingeniería de software, sistemas empresariales, automatización e inteligencia artificial.",
  openGraph: {
    title: "Diego Saldaño — Engineering · AI · Product",
    description:
      "Construyo e integro soluciones de software para problemas reales.",
    url: "https://diesaldano.com.ar",
    siteName: "Diego Saldaño",
    locale: "es_AR",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
