const experience = [
  {
    period: "ene 2025 — actualidad",
    role: "Senior Software Developer",
    company: "Santander Tecnología Argentina",
    description:
      "Modernización de tres aplicaciones internas de gran escala, con migración de Angular a React y Next.js. Desarrollo y mantenimiento de soluciones para prevención de fraude, alertas, prevención de lavado de activos y cumplimiento normativo. Trabajo con bases de datos, vulnerabilidades y estándares internos de arquitectura.",
    tags: ["React", "Next.js", "Angular", "TypeScript", "Python", "Oracle SQL", "OpenShift", "Docker", "Jest", "Xray"]
  },
  {
    period: "jul 2022 — may 2024",
    role: "Full Stack Developer",
    company: "Exolgan S.A.",
    description:
      "Desarrollo de microservicios y microfrontends para operaciones portuarias y logísticas, incluyendo gestión de turnos y administración de usuarios.",
    tags: ["NestJS", "Node.js", "TypeScript", "Vue 2/3", "Python", "SQL Server", "MongoDB", "OpenShift"]
  },
  {
    period: "may 2021 — mar 2022",
    role: "Full Stack Developer",
    company: "Forian LLC",
    description:
      "Implementación de funcionalidades y mejoras para una plataforma tecnológica de dispensarios y farmacias. Participación en definición de requerimientos, estimaciones y evolución del producto.",
    tags: ["JavaScript", "TypeScript", "Vue.js", "Vuetify", "Vuex", "Node.js", "SQL"]
  },
  {
    period: "ago 2019 — may 2021",
    role: "Full Stack Developer",
    company: "Newcom LCS",
    description:
      "Desarrollo y mejora de productos e interfaces para proyectos de tecnología y telecomunicaciones, incluyendo soluciones para Prisma Medios de Pago. Rediseño de interfaces con una mejora de experiencia de usuario reportada del 60% y desarrollo de visualizaciones de datos.",
    tags: ["JavaScript", "TypeScript", "React", "Chart.js", "Vue.js", "Vuetify", "Express", "Node.js", "SQL", "GitLab"]
  },
  {
    period: "jun 2018 — abr 2019",
    role: "Web Developer · Freelance",
    company: "Solution Box LLC",
    description:
      "Colaboración freelance en desarrollo web para clientes y proyectos digitales, luego del período de relación laboral con Solution Box SRL.",
    tags: ["HTML", "CSS", "CSS Grid", "Bootstrap", "jQuery", "JavaScript"]
  },
  {
    period: "dic 2015 — may 2018",
    role: "Web Developer",
    company: "Solution Box SRL",
    description:
      "Diseño y desarrollo de interfaces, catálogos de productos, campañas de email, landing pages, e-commerce y sitios corporativos para el sector de tecnología y distribución.",
    tags: ["HTML", "CSS", "CSS Grid", "Bootstrap", "jQuery", "JavaScript"]
  }
];

const capabilities = [
  {
    number: "01",
    title: "Software engineering",
    detail:
      "Aplicaciones web, modernización de sistemas, integraciones y plataformas internas."
  },
  {
    number: "02",
    title: "AI implementation",
    detail:
      "Automatización e integración de IA en procesos y productos, con foco en utilidad y operación."
  },
  {
    number: "03",
    title: "Enterprise systems",
    detail:
      "Soluciones para entornos empresariales, cumplimiento, prevención de fraude y procesos críticos."
  }
];

const principles = [
  ["01", "Primero el problema", "La tecnología es una herramienta. El resultado operativo es el objetivo."],
  ["02", "Integración real", "Las soluciones deben convivir con los sistemas, equipos y restricciones existentes."],
  ["03", "IA con supervisión", "Agentes y automatizaciones con límites claros, trazabilidad y aprobación humana."]
];

const education = [
  ["2025", "Técnico Superior en Programación", "Universidad Siglo 21 / Teclab"],
  ["2018", "Desarrollador JavaScript", "Educación IT"],
  ["2016", "Diseñador Web", "Da Vinci School"]
];

const email = "diesaldano@gmail.com";
const github = "https://github.com/Diesaldano";
const linkedin = "https://www.linkedin.com/in/diego-saldano";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <main id="main-content">
        <nav className="nav shell" aria-label="Navegación principal">
          <a className="wordmark" href="#top" aria-label="Diego Saldaño, inicio">DS<span>®</span></a>
          <div className="nav-links">
            <a href="#about">Perfil</a>
            <a href="#work">Experiencia</a>
            <a href="#capabilities">Qué hago</a>
            <a href="#education">Formación</a>
            <a className="nav-contact" href="#contact">Contacto</a>
          </div>
        </nav>

        <section className="hero shell" id="top">
          <div className="eyebrow"><span className="status-dot" /> PORTFOLIO PERSONAL / 2026</div>
          <div className="hero-grid">
            <div>
              <p className="kicker">SOFTWARE ENGINEER · AI · PRODUCT</p>
              <h1>Diseño y construyo<br /><em>soluciones</em> para<br />problemas reales.</h1>
              <p className="hero-copy">
                Soy Diego Saldaño. Tengo más de 11 años de experiencia en desarrollo
                de software y sistemas empresariales, trabajando en banca, logística,
                tecnología y salud. Conecto ingeniería, producto e inteligencia
                artificial para llevar ideas a implementaciones útiles.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">Ver trayectoria <span>↘</span></a>
                <a className="text-link" href="#contact">Conversemos ↗</a>
              </div>
            </div>
            <aside className="hero-aside">
              <div className="aside-index">DS / 001</div>
              <div className="orbit" aria-hidden="true">
                <div className="orbit-ring ring-one" />
                <div className="orbit-ring ring-two" />
                <div className="orbit-core">DS</div>
                <span className="orbit-label label-a">ENGINEERING</span>
                <span className="orbit-label label-b">SYSTEMS</span>
                <span className="orbit-label label-c">INTELLIGENCE</span>
              </div>
              <p className="aside-note">Curiosidad técnica.<br />Criterio de producto.<br />Ejecución responsable.</p>
            </aside>
          </div>
          <div className="hero-bottom">
            <span>ARGENTINA · SOFTWARE ENGINEERING / PRODUCT / AI</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="intro section shell" id="about">
          <div className="section-label"><span>01</span> / PERFIL</div>
          <div className="intro-content">
            <h2>Ingeniería con mirada de producto.</h2>
            <p>
              Mi recorrido combina desarrollo frontend y backend, modernización
              tecnológica, integración de sistemas y aplicaciones que acompañan
              procesos de negocio. Trabajé en entornos bancarios, fintech, logísticos
              y de tecnología para salud. Me interesa entender el contexto, diseñar
              una solución y llevarla a producción con calidad, colaboración y seguimiento.
            </p>
            <div className="fact-row">
              <div><strong>11+ AÑOS</strong><span>Experiencia en tecnología</span></div>
              <div><strong>6 ETAPAS</strong><span>Trayectoria profesional</span></div>
              <div><strong>3 EJES</strong><span>Engineering · Product · AI</span></div>
            </div>
          </div>
        </section>

        <section className="work-section section" id="work">
          <div className="shell">
            <div className="section-label"><span>02</span> / EXPERIENCIA</div>
            <div className="section-heading">
              <h2>Experiencia<br /><em>en contexto.</em></h2>
              <p>Una trayectoria construida en equipos y productos de distintos sectores.</p>
            </div>
            <div className="experience-list">
              {experience.map((item) => (
                <article className="experience-card" key={item.company}>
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

        <section className="section shell" id="capabilities">
          <div className="section-label"><span>03</span> / CAPACIDADES</div>
          <div className="section-heading">
            <h2>Del desafío<br /><em>a la solución.</em></h2>
            <p>Áreas en las que puedo aportar criterio técnico y capacidad de implementación.</p>
          </div>
          <div className="capability-list">
            {capabilities.map((item) => (
              <article className="capability" key={item.number}>
                <span className="capability-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span className="capability-plus" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="principles-section section">
          <div className="shell">
            <div className="section-label"><span>04</span> / PRINCIPIOS</div>
            <h2 className="principles-title">Tecnología útil.<br /><em>Decisiones conscientes.</em></h2>
            <div className="principles-grid">
              {principles.map(([number, title, detail]) => (
                <article key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section section shell" id="education">
          <div className="section-label"><span>05</span> / FORMACIÓN</div>
          <div className="section-heading">
            <h2>Formación<br /><em>y aprendizaje.</em></h2>
            <p>Estudios y formación técnica.</p>
          </div>
          <div className="education-list">
            {education.map(([year, title, institution]) => (
              <article className="education-item" key={title}>
                <span>{year}</span>
                <h3>{title}</h3>
                <p>{institution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section">
          <div className="shell projects-inner">
            <div>
              <div className="section-label"><span>06</span> / CÓDIGO</div>
              <h2>Trabajo y<br /><em>repositorios.</em></h2>
              <p>El código público y los proyectos que pueden compartirse están disponibles en GitHub. Los casos de estudio se incorporarán con contexto, alcance y evidencia verificable.</p>
            </div>
            <a className="button button-dark" href={github} target="_blank" rel="noreferrer" aria-label="Ver perfil de GitHub (abre en una pestaña nueva)">Ver GitHub <span>↗</span></a>
          </div>
        </section>

        <footer className="footer shell" id="contact">
          <div className="section-label"><span>07</span> / CONTACTO</div>
          <h2>Hablemos de lo<br /><em>que sigue.</em></h2>
          <p>Abierto a conversaciones sobre ingeniería, producto, IA y colaboración.</p>
          <a className="footer-link" href={`mailto:${email}`} aria-label={`Enviar un correo a ${email}`}>{email} ↗</a>
          <div className="social-links" aria-label="Perfiles profesionales">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub de Diego Saldaño (abre en una pestaña nueva)">GitHub ↗</a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Diego Saldaño (abre en una pestaña nueva)">LinkedIn ↗</a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 DIEGO SALDAÑO</span>
            <span>DISEÑADO CON CRITERIO. CONSTRUIDO CON CÓDIGO.</span>
            <a href="#top">VOLVER ARRIBA ↑</a>
          </div>
        </footer>
      </main>
    </>
  );
}
