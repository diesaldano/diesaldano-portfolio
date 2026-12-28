import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Perfil profesional | Diego Saldaño",
  description:
    "CV de Diego Saldaño: experiencia en desarrollo de software, aplicaciones empresariales, modernización tecnológica y formación."
};

const experience = [
  {
    company: "Santander Tecnología Argentina",
    role: "Senior Software Developer",
    period: "ENE 2025 — ACTUALIDAD",
    summary:
      "Desarrollo y modernización de aplicaciones internas para áreas de fraude, prevención de lavado de activos y cumplimiento normativo.",
    details: [
      "Modernización de tres aplicaciones de negocio, con migraciones de Angular a React y Next.js.",
      "Desarrollo y mantenimiento de sistemas de alertas y herramientas utilizadas en procesos críticos.",
      "Trabajo con bases de datos, análisis de vulnerabilidades y actualización de componentes asociados a CVE.",
      "Incorporación de prácticas de testing, estándares internos de arquitectura e integración continua."
    ],
    stack: "React · Next.js · Angular · TypeScript · Python · Oracle SQL · Docker · OpenShift · Debian · GitHub Actions · GitLab · Jest · Xray"
  },
  {
    company: "Exolgan S.A.",
    role: "Full Stack Developer",
    period: "JUL 2022 — MAY 2024",
    summary:
      "Desarrollo de soluciones para la operación logística y portuaria, dentro de una arquitectura basada en servicios y microfrontends.",
    details: [
      "Implementación y evolución de aplicaciones para operaciones y gestión de turnos.",
      "Desarrollo de interfaces y servicios, administración de usuarios e integración con sistemas existentes.",
      "Trabajo con bases de datos relacionales y no relacionales, y despliegues en entornos OpenShift."
    ],
    stack: "Node.js · NestJS · TypeScript · Vue 2/3 · Python · MS SQL Server · MongoDB · OpenShift · Bitbucket · Jira"
  },
  {
    company: "Forian LLC",
    role: "Full Stack Developer",
    period: "MAY 2021 — MAR 2022",
    summary:
      "Desarrollo de una plataforma tecnológica para el sector salud, orientada a dispensarios y farmacias.",
    details: [
      "Análisis de requerimientos, estimación e implementación de funcionalidades.",
      "Desarrollo frontend y backend, mantenimiento y trabajo con datos SQL."
    ],
    stack: "JavaScript · TypeScript · Vue · Vuetify · Vuex · Node.js · SQL"
  },
  {
    company: "Newcom LCS",
    role: "Full Stack Developer",
    period: "AGO 2019 — MAY 2021",
    summary:
      "Desarrollo de soluciones e interfaces para proyectos tecnológicos y de telecomunicaciones, incluyendo trabajos para Prisma Medios de Pago.",
    details: [
      "Desarrollo y rediseño de interfaces de usuario y visualizaciones de datos.",
      "Implementación de componentes frontend y servicios backend.",
      "Participación en mejoras de experiencia de usuario; el rediseño realizado reportó una mejora del 60% en UX."
    ],
    stack: "JavaScript · TypeScript · React · Chart.js · Vue · Vuex · Vuetify · Express · Node.js · SQL · GitLab"
  },
  {
    company: "Solution Box LLC",
    role: "Web Developer · Freelance",
    period: "JUN 2018 — ABR 2019",
    summary:
      "Desarrollo web freelance, con foco en maquetación, interfaces y adaptación responsive.",
    details: [
      "Construcción y mantenimiento de páginas y componentes web."
    ],
    stack: "HTML · CSS · CSS Grid · Bootstrap · jQuery · JavaScript"
  },
  {
    company: "Solution Box SRL",
    role: "Web Developer",
    period: "DIC 2015 — MAY 2018",
    summary:
      "Desarrollo de sitios corporativos, catálogos, landing pages, campañas de email y soluciones de comercio electrónico.",
    details: [
      "Producción y mantenimiento de piezas y sitios web para marcas como HP, Cisco, Lenovo, LG, Samsung, Epson y Huawei."
    ],
    stack: "HTML · CSS3 · CSS Grid · Bootstrap · jQuery · JavaScript"
  }
];

const education = [
  {
    institution: "Universidad Siglo 21 / Teclab",
    title: "Técnico Superior en Programación",
    date: "DIC 2025"
  },
  {
    institution: "Educación IT",
    title: "Desarrollador JavaScript",
    date: "OCT 2018"
  },
  {
    institution: "Da Vinci School",
    title: "Diseñador Web",
    date: "OCT 2016"
  }
];

export default function ProfilePage() {
  return (
    <main className="profile-page">
      <nav className="nav shell">
        <Link className="wordmark" href="/">DS<span>®</span></Link>
        <div className="nav-links">
          <Link href="/">Inicio</Link>
          <a href="#experiencia">Experiencia</a>
          <a href="#formacion">Formación</a>
          <Link className="nav-contact" href="/#contact">Contacto ↗</Link>
        </div>
      </nav>

      <header className="profile-hero shell">
        <div className="eyebrow"><span className="status-dot" /> PERFIL PROFESIONAL / CV</div>
        <p className="kicker">DIEGO SALDAÑO · SOFTWARE DEVELOPER</p>
        <h1>Desarrollador de software<br /><em>con experiencia empresarial.</em></h1>
        <div className="profile-lead-grid">
          <p className="profile-lead">
            Desarrollador de software con más de 11 años de experiencia en
            construcción, mantenimiento y modernización de aplicaciones web.
            Trabajé en tecnología, logística, salud y servicios financieros,
            participando en productos y sistemas que acompañan operaciones
            reales de negocio.
          </p>
          <div className="profile-side-note">
            <p>Experiencia en desarrollo frontend y backend, integración de sistemas, bases de datos, testing y despliegues en entornos empresariales.</p>
            <p><a href="mailto:diesaldano@gmail.com">diesaldano@gmail.com</a></p>
            <p><a href="https://www.linkedin.com/in/diesaldano" target="_blank" rel="noreferrer">LinkedIn ↗</a> · <a href="https://github.com/diesaldano" target="_blank" rel="noreferrer">GitHub ↗</a></p>
          </div>
        </div>
        <div className="profile-meta">
          <span>DESARROLLO FULL STACK</span>
          <span>APLICACIONES EMPRESARIALES</span>
          <span>MODERNIZACIÓN DE SISTEMAS</span>
        </div>
      </header>

      <section className="profile-story section" id="experiencia">
        <div className="shell">
          <div className="section-label"><span>01</span> / EXPERIENCIA PROFESIONAL</div>
          <div className="profile-cv-intro">
            <h2>Recorrido<br /><em>profesional.</em></h2>
            <p className="profile-muted">Experiencia en equipos de desarrollo y proyectos de distinta escala, desde soluciones web hasta aplicaciones empresariales integradas con procesos operativos y regulatorios.</p>
          </div>
          <div className="profile-cv-list">
            {experience.map((job, index) => (
              <article className="profile-cv-job" key={job.company}>
                <div className="profile-cv-period">{job.period}</div>
                <div className="profile-cv-body">
                  <div className="profile-cv-heading">
                    <div>
                      <h3>{job.company}</h3>
                      <p>{job.role}</p>
                    </div>
                    <span>0{index + 1}</span>
                  </div>
                  <p className="profile-cv-summary">{job.summary}</p>
                  <ul>
                    {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  <div className="profile-cv-stack">{job.stack}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="profile-stack-section section">
        <div className="shell profile-stack-grid">
          <div>
            <div className="section-label"><span>02</span> / CONOCIMIENTOS</div>
            <h2>Tecnologías y<br /><em>herramientas.</em></h2>
            <p className="profile-muted">Herramientas utilizadas en distintos proyectos y contextos de trabajo.</p>
          </div>
          <div className="profile-cv-skills">
            <div><span>Frontend</span><p>React · Next.js · Angular · Vue · TypeScript · JavaScript · HTML · CSS · Bootstrap</p></div>
            <div><span>Backend</span><p>Node.js · NestJS · Express · Python</p></div>
            <div><span>Datos</span><p>Oracle SQL · MS SQL Server · MongoDB · SQL</p></div>
            <div><span>Infraestructura y calidad</span><p>Docker · OpenShift · Debian · GitHub Actions · GitLab · Bitbucket · Jest · Xray</p></div>
            <div><span>Gestión y colaboración</span><p>Jira · Confluence · Git · trabajo con estándares internos de arquitectura y equipos multidisciplinarios</p></div>
          </div>
        </div>
      </section>

      <section className="profile-direction section" id="formacion">
        <div className="shell">
          <div className="section-label"><span>03</span> / FORMACIÓN</div>
          <h2>Formación<br /><em>académica.</em></h2>
          <div className="profile-education-list">
            {education.map((item) => (
              <article key={item.institution}>
                <span>{item.date}</span>
                <div><h3>{item.title}</h3><p>{item.institution}</p></div>
              </article>
            ))}
          </div>
          <div className="profile-outro">
            <p>Experiencia, formación y aprendizaje continuo aplicados al desarrollo de soluciones de software.</p>
            <Link className="button button-dark" href="/#contact">Contacto <span>↗</span></Link>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <div className="footer-bottom">
          <span>© 2026 DIEGO SALDAÑO</span>
          <Link href="/">VOLVER AL INICIO ↑</Link>
          <Link href="/#contact">CONTACTO ↗</Link>
        </div>
      </footer>
    </main>
  );
}
