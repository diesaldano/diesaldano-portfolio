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

const experience = [
  {
    period: "ENE 2025 — ACTUALIDAD",
    role: "Senior Software Developer",
    company: "Santander Tecnología Argentina",
    description:
      "Desarrollo y evolución de aplicaciones internas críticas para prevención de fraude y cumplimiento normativo. Participación en la modernización de tres aplicaciones de gestión de alertas, compliance y prevención de lavado de activos, migrando interfaces de Angular a React. También trabajo en mantenimiento, consultas y tareas sobre bases de datos.",
    tags: ["React", "Next.js", "Angular", "TypeScript", "Python", "Oracle SQL", "OpenShift", "Docker", "GitHub Actions", "Jest", "Xray"]
  },
  {
    period: "JUL 2022 — MAY 2024",
    role: "Full Stack Developer",
    company: "Exolgan S.A.",
    description:
      "Desarrollo de soluciones para operaciones logísticas y portuarias, incluyendo sistemas de turnos y administración de usuarios. Trabajo con arquitecturas basadas en microservicios y microfrontends.",
    tags: ["Node.js", "NestJS", "TypeScript", "Vue 2/3", "Python", "SQL Server", "MongoDB", "OpenShift"]
  },
  {
    period: "MAY 2021 — MAR 2022",
    role: "Full Stack Developer",
    company: "Forian LLC",
    description:
      "Desarrollo full stack para una plataforma del sector healthcare orientada a la gestión de dispensarios y farmacias.",
    tags: ["JavaScript", "TypeScript", "Vue.js", "Vuetify", "Vuex", "Node.js", "SQL"]
  },
  {
    period: "AGO 2019 — MAY 2021",
    role: "Full Stack Developer",
    company: "Newcom LCS",
    description:
      "Desarrollo de interfaces y aplicaciones para proyectos de tecnología y telecomunicaciones, incluyendo soluciones para Prisma Medios de Pago. Participación en rediseños de UX, visualización de datos y desarrollo de servicios.",
    tags: ["React", "Vue.js", "TypeScript", "JavaScript", "Chart.js", "Vuetify", "Express", "Node.js", "SQL", "GitLab"]
  },
  {
    period: "JUN 2018 — ABR 2019",
    role: "Freelance Web Developer",
    company: "Solution Box LLC",
    description:
      "Desarrollo web freelance y colaboración en proyectos digitales para clientes y necesidades comerciales.",
    tags: ["Desarrollo web", "Frontend"]
  },
  {
    period: "DIC 2015 — MAY 2018",
    role: "Desarrollador Web",
    company: "Solution Box SRL",
    description:
      "Desarrollo y mantenimiento de interfaces web, catálogos digitales, campañas de email, landing pages, sitios corporativos y tiendas de comercio electrónico para marcas de tecnología.",
    tags: ["HTML", "CSS", "JavaScript", "E-commerce", "Email marketing", "Landing pages"]
  }
];

const principles = [
  ["01", "Primero el problema", "La tecnología es una herramienta. El resultado operativo es el objetivo."],
  ["02", "Integración real", "Las soluciones deben convivir con los sistemas, equipos y restricciones existentes."],
  ["03", "IA con supervisión", "Agentes y automatizaciones con límites claros, trazabilidad y aprobación humana."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Navegación principal">
        <a className="wordmark" href="#top" aria-label="Diego Saldaño, inicio">DS<span>®</span></a>
        <div className="nav-links">
          <a href="#about">Perfil</a>
          <a href="#work">Experiencia</a>
          <a href="#capabilities">Qué hago</a>
          <a className="nav-contact" href="#contact">Contacto ↗</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span className="status-dot" /> PORTFOLIO PERSONAL / 2026</div>
        <div className="hero-grid">
          <div>
            <p className="kicker">SOFTWARE ENGINEER · AI · PRODUCT</p>
            <h1>Diseño y construyo<br /><em>soluciones</em> para<br />problemas reales.</h1>
            <p className="hero-copy">
              Soy Diego Saldaño. Desde 2015 trabajo en tecnología, desarrollando
              productos digitales y sistemas empresariales. Me interesa conectar
              ingeniería, producto e inteligencia artificial para llevar ideas a
              implementaciones útiles.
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
          <span>ARGENTINA · SOFTWARE DEVELOPMENT SINCE 2015</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro section shell" id="about">
        <div className="section-label"><span>01</span> / PERFIL</div>
        <div className="intro-content">
          <h2>Ingeniería con mirada de producto.</h2>
          <p>
            Mi recorrido combina desarrollo frontend y backend, aplicaciones
            empresariales, modernización tecnológica y plataformas internas de
            negocio. Trabajé en industrias como tecnología, telecomunicaciones,
            logística, healthcare y servicios financieros. Me interesa entender
            el contexto de cada problema, diseñar soluciones sostenibles y
            acompañar su implementación.
          </p>
          <div className="fact-row">
            <div><strong>2015</strong><span>Inicio en tecnología</span></div>
            <div><strong>Full Stack</strong><span>Experiencia de desarrollo</span></div>
            <div><strong>AI & automation</strong><span>Interés de especialización</span></div>
          </div>
          <div className="profile-links" aria-label="Perfiles profesionales">
            <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/diesaldano" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </section>

      <section className="work-section section" id="work">
        <div className="shell">
          <div className="section-label"><span>02</span> / EXPERIENCIA</div>
          <div className="section-heading">
            <h2>Una trayectoria<br /><em>en evolución.</em></h2>
            <p>Más de una década construyendo soluciones digitales en distintos equipos e industrias.</p>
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
          <p className="editorial-note">La experiencia se presenta en forma cronológica; los casos de estudio y proyectos públicos se incorporarán por separado.</p>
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

      <footer className="footer shell" id="contact">
        <div className="section-label"><span>05</span> / CONTACTO</div>
        <h2>Hablemos de lo<br /><em>que sigue.</em></h2>
        <p>Abierto a conversaciones sobre ingeniería, producto, IA y colaboración.</p>
        <a className="footer-link" href="mailto:diesaldano@gmail.com">DIESALDANO@GMAIL.COM ↗</a>
        <div className="footer-social">
          <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          <a href="https://www.linkedin.com/in/diesaldano" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DIEGO SALDAÑO</span>
          <span>DISEÑADO CON CRITERIO. CONSTRUIDO CON CÓDIGO.</span>
          <a href="#top">VOLVER ARRIBA ↑</a>
        </div>
      </footer>
    </main>
  );
}
