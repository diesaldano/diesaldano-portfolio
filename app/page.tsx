import Link from "next/link";

const capabilities = [
  {
    number: "01",
    title: "Forward Deployed Engineering",
    detail:
      "Trabajo cerca del negocio y de los equipos para entender el problema, diseñar la solución e implementarla donde realmente se necesita."
  },
  {
    number: "02",
    title: "AI & automation",
    detail:
      "Agentes, automatizaciones e inteligencia artificial integrados a procesos reales, con foco en utilidad, control y adopción."
  },
  {
    number: "03",
    title: "Software & systems integration",
    detail:
      "Aplicaciones, APIs, modernización e integración de sistemas existentes para conectar herramientas, datos y operaciones."
  },
  {
    number: "04",
    title: "Product engineering",
    detail:
      "De la exploración al despliegue: convertir necesidades ambiguas en productos y soluciones mantenibles que puedan evolucionar."
  }
];

const principles = [
  ["01", "Primero el problema", "La tecnología es una herramienta. El resultado operativo es el objetivo."],
  ["02", "Integración real", "Las soluciones tienen que convivir con los sistemas, equipos y restricciones existentes."],
  ["03", "IA con criterio", "AI-first no significa AI-only: cada herramienta se elige por el valor que aporta."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Navegación principal">
        <a className="wordmark" href="#top" aria-label="Diego Saldaño, inicio">DS<span>®</span></a>
        <div className="nav-links">
          <a href="#approach">Qué hago</a>
          <Link href="/perfil">About / Experience</Link>
          <a className="nav-contact" href="#contact">Contacto ↗</a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span className="status-dot" /> FORWARD DEPLOYED ENGINEERING · ARGENTINA</div>
        <div className="hero-grid">
          <div>
            <p className="kicker">FORWARD DEPLOYED ENGINEERING · AI · SOFTWARE ENGINEERING</p>
            <h1>Diseño e implemento<br /><em>soluciones</em> para<br />problemas reales.</h1>
            <p className="hero-copy">
              Soy Diego Saldaño. Combino ingeniería de software, inteligencia
              artificial y mirada de producto para llevar desafíos del negocio
              a soluciones concretas: desde la primera exploración hasta la
              integración y puesta en producción.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#approach">Qué puedo hacer <span>↘</span></a>
              <a className="text-link" href="#contact">Conversemos ↗</a>
            </div>
          </div>
          <aside className="hero-aside">
            <div className="aside-index">DS / FDE</div>
            <div className="orbit" aria-hidden="true">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="orbit-core">DS</div>
              <span className="orbit-label label-a">ENGINEERING</span>
              <span className="orbit-label label-b">AI SYSTEMS</span>
              <span className="orbit-label label-c">PRODUCT</span>
            </div>
            <p className="aside-note">Entender el contexto.<br />Construir con criterio.<br />Implementar en operación.</p>
          </aside>
        </div>
        <div className="hero-bottom">
          <span>AI-FIRST · NOT AI-ONLY</span>
          <span>FROM BUSINESS PROBLEM TO WORKING SOLUTION ↓</span>
        </div>
      </section>

      <section className="intro section shell" id="approach">
        <div className="section-label"><span>01</span> / FORWARD DEPLOYED APPROACH</div>
        <div className="intro-content">
          <h2>La tecnología tiene valor cuando resuelve algo concreto.</h2>
          <p>
            No se trata solamente de escribir código ni de sumar herramientas de IA.
            Se trata de trabajar cerca del problema: entender cómo opera un negocio,
            identificar oportunidades, diseñar una respuesta técnica y llevarla a
            producción junto con las personas que la van a usar. Ingeniería,
            integración y ejecución en el contexto real.
          </p>
          <div className="fact-row">
            <div><strong>Discover</strong><span>Entender el problema</span></div>
            <div><strong>Build</strong><span>Diseñar e implementar</span></div>
            <div><strong>Deploy</strong><span>Integrar y evolucionar</span></div>
          </div>
          <div className="profile-links">
            <Link href="/perfil">Conocer mi experiencia ↗</Link>
            <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/diesaldano/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </section>

      <section className="section shell" id="capabilities">
        <div className="section-label"><span>02</span> / CAPABILITIES</div>
        <div className="section-heading">
          <h2>Del desafío<br /><em>a la implementación.</em></h2>
          <p>Un enfoque práctico para construir, integrar y poner en marcha soluciones digitales.</p>
        </div>
        <div className="capability-list" id="approach-services">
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

      <section className="principles-section section" id="principles">
        <div className="shell">
          <div className="section-label"><span>03</span> / PRINCIPIOS DE TRABAJO</div>
          <h2 className="principles-title">Tecnología útil.<br /><em>Impacto en el mundo real.</em></h2>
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
        <div className="section-label"><span>04</span> / CONTACTO</div>
        <h2>¿Tenés un desafío<br /><em>para resolver?</em></h2>
        <p>Conversemos sobre ingeniería, IA, automatización, integración y producto.</p>
        <a className="footer-link" href="mailto:diesaldano@gmail.com">DIESALDANO@GMAIL.COM ↗</a>
        <div className="footer-social">
          <a href="https://github.com/Diesaldano" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          <a href="https://www.linkedin.com/in/diesaldano/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
          <Link href="/perfil">ABOUT / EXPERIENCE ↗</Link>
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
