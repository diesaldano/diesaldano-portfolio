import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://diesaldano-portfolio.vercel.app";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Saldaño",
  alternateName: "Diego Saldano",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  email: "mailto:diesaldano@gmail.com",
  jobTitle: "Senior Software Developer",
  description:
    "Software engineer enfocado en Forward Deployed Engineering, inteligencia artificial, integración de sistemas y desarrollo de producto. Experiencia en tecnología desde 2015.",
  sameAs: [
    "https://www.linkedin.com/in/diesaldano/",
    "https://github.com/Diesaldano"
  ],
  knowsAbout: [
    "Forward Deployed Engineering",
    "Software Engineering",
    "Artificial Intelligence",
    "AI Solutions Engineering",
    "Business Automation",
    "Systems Integration",
    "Product Engineering"
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Diego Saldaño | Forward Deployed Engineering · AI · Software",
    template: "%s | Diego Saldaño"
  },
  description:
    "Diego Saldaño: Forward Deployed Engineering, ingeniería de software e inteligencia artificial. Diseño, integro e implemento soluciones tecnológicas para problemas reales de negocio.",
  applicationName: "Diego Saldaño — Portfolio",
  authors: [{ name: "Diego Saldaño", url: siteUrl }],
  creator: "Diego Saldaño",
  publisher: "Diego Saldaño",
  keywords: [
    "Diego Saldaño",
    "Diego Saldano",
    "Forward Deployed Engineering",
    "FDE",
    "Software Engineering",
    "Software Developer Argentina",
    "AI Engineering",
    "Inteligencia artificial",
    "Automatización de procesos",
    "Integración de sistemas",
    "Product Engineering"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "Diego Saldaño",
    title: "Diego Saldaño | Forward Deployed Engineering · AI · Software",
    description:
      "Ingeniería de software e IA aplicadas a problemas reales. Del entendimiento del negocio a la implementación en producción.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Diego Saldaño — Forward Deployed Engineering, AI y Software Engineering"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Saldaño | Forward Deployed Engineering · AI · Software",
    description:
      "Ingeniería de software e IA aplicadas a problemas reales. Del entendimiento del negocio a la implementación.",
    images: ["/opengraph-image"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
