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
    period: "2025 — actualidad",
    role: "Senior Software Developer",
    company: "Santander Tecnología Argentina",
    description:
      "Desarrollo y evolución de aplicaciones internas vinculadas a procesos críticos, prevención de fraude y cumplimiento normativo.",
    tags: ["React", "Next.js", "Python", "Oracle SQL", "OpenShift", "Docker"]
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
      <nav className="nav shell">
        <a className="wordmark" href="#top">DS<span>®</span></a>
        <div className="nav-links">
          <a href="/perfil">Perfil</a>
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
              Soy Diego Saldaño. Trabajo en ingeniería de software y sistemas
              empresariales. Me interesa conectar tecnología, producto e
              inteligencia artificial para llevar ideas a implementaciones útiles.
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
          <span>ARGENTINA · DISPONIBLE PARA PROYECTOS SELECCIONADOS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="intro section shell" id="about">
        <div className="section-label"><span>01</span> / PERFIL</div>
        <div className="intro-content">
          <h2>Ingeniería con mirada de producto.</h2>
          <p>
            Mi experiencia combina desarrollo de aplicaciones, modernización
            tecnológica y trabajo sobre plataformas internas de negocio. Me
            interesa especialmente la intersección entre software, automatización
            e inteligencia artificial: entender el contexto, diseñar una solución
            y llevarla a producción con calidad y seguimiento.
          </p>
          <div className="fact-row">
            <div><strong>01</strong><span>Software engineering</span></div>
            <div><strong>02</strong><span>Enterprise applications</span></div>
            <div><strong>03</strong><span>AI & automation</span></div>
          </div>
        </div>
      </section>

      <section className="work-section section" id="work">
        <div className="shell">
          <div className="section-label"><span>02</span> / EXPERIENCIA</div>
          <div className="section-heading">
            <h2>Experiencia<br /><em>en contexto.</em></h2>
            <p>Construir software también es comprender el entorno donde va a funcionar.</p>
          </div>
          {experience.map((item) => (
            <article className="experience-card" key={item.company}>
              <div className="experience-period">{item.period}</div>
              <div className="experience-main">
                <p className="company">{item.company}</p>
                <h3>{item.role}</h3>
                <p className="experience-description">{item.description}</p>
                <div className="tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <span className="experience-arrow">↗</span>
            </article>
          ))}
          <p className="editorial-note">Más proyectos y casos de estudio se incorporarán a medida que puedan publicarse y documentarse.</p>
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
              <span className="capability-plus">↗</span>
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
        <a className="footer-link" href="mailto:CONTACT_EMAIL">CONTACT_EMAIL ↗</a>
        <div className="footer-bottom">
          <span>© 2026 DIEGO SALDAÑO</span>
          <span>DISEÑADO CON CRITERIO. CONSTRUIDO CON CÓDIGO.</span>
          <a href="#top">VOLVER ARRIBA ↑</a>
        </div>
      </footer>
    </main>
  );
}
