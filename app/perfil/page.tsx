import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = "https://diesaldano-portfolio.vercel.app";

export const metadata: Metadata = {
  title: "Perfil profesional | Software Engineer & FDE",
  description:
    "Conocé la trayectoria de Diego Saldaño: más de 11 años en tecnología, desarrollo de software, sistemas empresariales, integración, producto e inteligencia artificial.",
  alternates: {
    canonical: "/perfil"
  },
  openGraph: {
    type: "profile",
    url: `${siteUrl}/perfil`,
    title: "Diego Saldaño | Perfil profesional y experiencia",
    description:
      "Trayectoria profesional desde 2015 en comercio tecnológico, medios de pago, healthcare, logística portuaria y servicios financieros.",
    siteName: "Diego Saldaño",
    locale: "es_AR",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Diego Saldaño — perfil profesional"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Saldaño | Perfil profesional",
    description:
      "Más de 11 años en tecnología: desarrollo de software, sistemas empresariales, integración y producto.",
    images: ["/opengraph-image"]
  }
};

const experience = [
  {
    period: "ENE 2025 — ACTUALIDAD",
    role: "Desarrollador de Software Senior",
    company: "Santander Tecnología Argentina",
    description:
      "Modernización de tres aplicaciones internas principales mediante migraciones de Angular hacia React y Next.js. Desarrollo y mantenimiento de soluciones para prevención de lavado de activos, cumplimiento regulatorio, prevención de fraude y gestión de alertas. Participación en seguimiento y remediación de vulnerabilidades (CVE) con herramientas internas y mejoras de datos mediante SQL.",
    tags: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Python", "Oracle SQL", "OpenShift", "Docker", "Debian", "GitHub Actions", "GitLab", "Jest", "Xray"]
  },
  {
    period: "JUL 2022 — MAY 2024",
    role: "Full Stack Developer",
    company: "Exolgan S.A.",
    description:
      "Soluciones para operaciones logísticas y portuarias: sistemas de turnos, administración de usuarios y aplicaciones basadas en microservicios y microfrontends.",
    tags: ["Node.js", "NestJS", "TypeScript", "Vue", "Python", "SQL Server", "MongoDB"]
  },
  {
    period: "MAY 2021 — MAR 2022",
    role: "Full Stack Developer",
    company: "Forian LLC",
    description:
      "Desarrollo full stack para una plataforma del sector healthcare orientada a la gestión de dispensarios y farmacias.",
    tags: ["JavaScript", "TypeScript", "Vue.js", "Vuetify", "Node.js", "SQL"]
  },
  {
    period: "AGO 2019 — MAY 2021",
    role: "Full Stack Developer",
    company: "Newcom LCS",
    description:
      "Diseño, desarrollo y mejora de productos de software e interfaces para operaciones de negocio vinculadas a medios de pago, incluyendo proyectos para Prisma Medios de Pago. Rediseño de interfaces con una mejora reportada del 60 % en la experiencia de usuario y desarrollo de visualizaciones de datos para reportes de gestión.",
    tags: ["React", "Vue.js", "TypeScript", "Chart.js", "Node.js", "SQL", "GitLab"]
  },
  {
    period: "JUN 2018 — ABR 2019",
    role: "Freelance Web Developer",
    company: "Solution Box LLC",
    description:
      "Continuidad de la colaboración con Solution Box luego de la etapa de relación laboral, realizando trabajos de desarrollo web para clientes y proyectos digitales bajo modalidad freelance independiente.",
    tags: ["Desarrollo web", "Frontend"]
  },
  {
    period: "DIC 2015 — MAY 2018",
    role: "Desarrollador Web",
    company: "Solution Box SRL",
    description:
      "Desarrollo de interfaces, catálogos digitales, campañas de email, landing pages, sitios corporativos y tiendas online para marcas de tecnología.",
    tags: ["HTML", "CSS", "JavaScript", "E-commerce"]
  }
];

function SocialIcon({ name }: { name: "github" | "linkedin" | "mail" | "arrow" }) {
  if (name === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  }
  if (name === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8v11M5 5.2v.1M10 19v-6.2c0-2 1.2-3.2 3-3.2s3 1.2 3 3.2V19m0-6.2c0-2 1.2-3.2 3-3.2s3 1.2 3 3.2V19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>;
  }
  if (name === "mail") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Profile() {
  return (
    <main>
      <nav className="nav shell" aria-label="Navegación principal">
        <Link className="wordmark" href="/" aria-label="Diego Saldaño, inicio">DS<span>®</span></Link>
        <div className="nav-links">
          <Link href="/">Inicio</Link>
          <a href="#work">Experiencia</a>
          <a className="nav-contact" href="#contact">Contacto ↗</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span className="status-dot" /> PERFIL PROFESIONAL · ARGENTINA</div>
        <div className="profile-hero">
          <div className="profile-copy">
            <p className="kicker">FORWARD DEPLOYED ENGINEERING · AI · SOFTWARE ENGINEERING</p>
            <h1>Hola, soy<br /><em>Diego Saldaño.</em></h1>
            <p className="hero-copy">
              Trabajo en tecnología desde 2015. Desarrollo software y acompaño la
              evolución de productos y sistemas en equipos de distintas industrias.
              Me interesa resolver problemas reales combinando ingeniería, mirada
              de producto y nuevas herramientas.
            </p>
            <div className="profile-socials" aria-label="Enlaces de contacto">
              <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer" aria-label="GitHub personal"><SocialIcon name="github" /><span>GitHub personal</span></a>
              <a href="https://www.linkedin.com/in/diesaldano/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><SocialIcon name="linkedin" /><span>LinkedIn</span></a>
              <a href="mailto:diesaldano@gmail.com" aria-label="Enviar email"><SocialIcon name="mail" /><span>Email</span></a>
              <a href="#work" aria-label="Ver experiencia"><SocialIcon name="arrow" /><span>Trayectoria</span></a>
            </div>
          </div>
          <aside className="profile-portrait" aria-label="Monograma de marca personal">
            <div className="portrait-monogram">DS</div>
            <span>ARGENTINA</span>
          </aside>
        </div>
        <div className="hero-bottom">
          <span>DESARROLLO DE SOFTWARE · DESDE 2015</span>
          <a href="#work">RECORRIDO PROFESIONAL ↓</a>
        </div>
      </section>

      <section className="intro section shell" id="about">
        <div className="section-label"><span>01</span> / ABOUT ME</div>
        <div className="intro-content">
          <h2>Una carrera construida<br />resolviendo problemas.</h2>
          <p>
            Mi recorrido pasa por comercio tecnológico, medios de pago, healthcare,
            logística portuaria y servicios financieros. Trabajé tanto en desarrollo de
            producto como en aplicaciones empresariales, integraciones y
            modernización de sistemas. Me gusta entender cómo funciona cada
            negocio y traducir esa complejidad en software claro, mantenible y útil.
          </p>
          <div className="fact-row">
            <div><strong>11+ años</strong><span>En tecnología</span></div>
            <div><strong>Full Stack</strong><span>Frontend y backend</span></div>
            <div><strong>Producto</strong><span>Mirada integral</span></div>
          </div>
        </div>
      </section>

      <section className="work-section section" id="work">
        <div className="shell">
          <div className="section-label"><span>02</span> / EXPERIENCE</div>
          <div className="section-heading">
            <h2>Mi recorrido<br /><em>profesional.</em></h2>
            <p>De los primeros proyectos web a sistemas empresariales y productos digitales.</p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-card" key={item.company + item.period}>
                <div className="experience-period">{item.period}</div>
                <div className="experience-main">
                  <p className="company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p className="experience-description">{item.description}</p>
                  <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <span className="experience-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer shell" id="contact">
        <div className="section-label"><span>03</span> / CONTACTO</div>
        <h2>¿Hablamos?</h2>
        <p>Abierto a conversaciones sobre desarrollo de software, producto y tecnología.</p>
        <a className="footer-link" href="mailto:diesaldano@gmail.com">DIESALDANO@GMAIL.COM ↗</a>
        <div className="footer-social">
          <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer">GITHUB PERSONAL ↗</a>
          <a href="https://www.linkedin.com/in/diesaldano/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DIEGO SALDAÑO</span>
          <span>FORWARD DEPLOYED ENGINEERING · AI · SOFTWARE ENGINEERING</span>
          <a href="#top">VOLVER ARRIBA ↑</a>
        </div>
      </footer>
    </main>
  );
}
