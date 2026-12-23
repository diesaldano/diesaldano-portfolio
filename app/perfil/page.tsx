import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Perfil",
  description:
    "Recorrido profesional, experiencia en ingeniería de software y dirección hacia la implementación de soluciones con IA."
};

const focusAreas = [
  {
    number: "01",
    title: "Desarrollo de aplicaciones",
    description:
      "Construcción y evolución de aplicaciones web internas, con foco en mantenibilidad, experiencia de uso e integración con sistemas existentes."
  },
  {
    number: "02",
    title: "Modernización tecnológica",
    description:
      "Migraciones de Angular a React, actualización de componentes y evolución de aplicaciones que acompañan procesos relevantes del negocio."
  },
  {
    number: "03",
    title: "Calidad, seguridad y entrega",
    description:
      "Trabajo con testing, análisis de vulnerabilidades, estándares internos de arquitectura y flujos de integración y entrega continua."
  }
];

const toolkit = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Oracle SQL",
  "Docker",
  "OpenShift",
  "GitHub Actions",
  "GitLab",
  "Jest",
  "Xray"
];

export default function ProfilePage() {
  return (
    <main className="profile-page">
      <nav className="nav shell">
        <Link className="wordmark" href="/">DS<span>®</span></Link>
        <div className="nav-links">
          <Link href="/">Inicio</Link>
          <a href="#recorrido">Recorrido</a>
          <a href="#direccion">Dirección</a>
          <Link className="nav-contact" href="/#contact">Contacto ↗</Link>
        </div>
      </nav>

      <header className="profile-hero shell">
        <div className="eyebrow"><span className="status-dot" /> PERFIL / RECORRIDO PROFESIONAL</div>
        <p className="kicker">DIEGO SALDAÑO · SOFTWARE ENGINEERING</p>
        <h1>Construir tecnología.<br /><em>Entender lo que mueve.</em></h1>
        <div className="profile-lead-grid">
          <p className="profile-lead">
            Soy desarrollador de software. Mi trabajo está en la intersección
            entre aplicaciones, procesos de negocio y tecnología: entender un
            problema, trabajar con sus restricciones y convertirlo en una
            solución que pueda sostenerse en el tiempo.
          </p>
          <p className="profile-side-note">
            Hoy trabajo en entornos empresariales y estoy ampliando mi campo
            hacia la arquitectura de soluciones, la inteligencia artificial
            aplicada y la implementación de productos.
          </p>
        </div>
        <div className="profile-meta">
          <span>01 — INGENIERÍA</span>
          <span>02 — SISTEMAS EMPRESARIALES</span>
          <span>03 — IA APLICADA</span>
        </div>
      </header>

      <section className="profile-story section" id="recorrido">
        <div className="shell">
          <div className="section-label"><span>01</span> / QUÉ VENGO HACIENDO</div>
          <div className="profile-story-grid">
            <div>
              <h2>Software en<br /><em>contexto real.</em></h2>
              <p className="profile-muted">
                No trabajo solamente sobre interfaces o funcionalidades
                aisladas. Me interesa cómo se conecta cada pieza con la
                operación, los datos, la seguridad y las personas que la usan.
              </p>
            </div>
            <div className="profile-current-role">
              <span className="profile-overline">EXPERIENCIA ACTUAL · 2025 — PRESENTE</span>
              <h3>Senior Software Developer</h3>
              <p className="profile-company">Santander Tecnología Argentina</p>
              <p>
                Desarrollo y evolución de aplicaciones internas vinculadas a
                procesos críticos, prevención de fraude y cumplimiento
                normativo. Trabajo en soluciones que requieren consistencia,
                trazabilidad y atención al impacto operativo.
              </p>
              <p>
                En este contexto participé en la modernización de aplicaciones,
                migraciones tecnológicas, mantenimiento evolutivo e integración
                de prácticas de calidad y seguridad.
              </p>
            </div>
          </div>

          <div className="profile-focus-list">
            {focusAreas.map((area) => (
              <article className="profile-focus-item" key={area.number}>
                <span>{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="profile-stack-section section">
        <div className="shell profile-stack-grid">
          <div>
            <div className="section-label"><span>02</span> / HERRAMIENTAS Y PRÁCTICAS</div>
            <h2>Un stack al<br /><em>servicio del problema.</em></h2>
            <p className="profile-muted">
              Tecnologías y prácticas con las que trabajé en desarrollo,
              mantenimiento, modernización y entrega de software.
            </p>
          </div>
          <div className="profile-toolkit">
            {toolkit.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </div>
      </section>

      <section className="profile-direction section" id="direccion">
        <div className="shell">
          <div className="section-label"><span>03</span> / HACIA DÓNDE VOY</div>
          <h2>De desarrollar<br />soluciones a <em>integrarlas.</em></h2>
          <div className="profile-direction-grid">
            <p>
              Mi siguiente etapa apunta a ampliar el alcance de la ingeniería:
              participar antes en la definición del problema, conectar
              tecnología con objetivos de negocio y acompañar la implementación
              hasta que la solución esté realmente funcionando.
            </p>
            <div className="profile-next">
              <article>
                <span>01 / AI & AUTOMATION</span>
                <h3>IA aplicada</h3>
                <p>Diseñar integraciones y automatizaciones que resuelvan tareas concretas, con supervisión y criterios claros.</p>
              </article>
              <article>
                <span>02 / SOLUTION DESIGN</span>
                <h3>Diseño de soluciones</h3>
                <p>Conectar arquitectura, producto, datos y operación para elegir soluciones viables y mantenibles.</p>
              </article>
              <article>
                <span>03 / IMPLEMENTATION</span>
                <h3>Implementación cercana al negocio</h3>
                <p>Trabajar con equipos y organizaciones para llevar una idea desde el diagnóstico hasta una entrega verificable.</p>
              </article>
            </div>
          </div>
          <div className="profile-outro">
            <p>No se trata de sumar tecnología por sumar. Se trata de hacer que funcione, que aporte y que pueda evolucionar.</p>
            <Link className="button button-dark" href="/#contact">Hablemos <span>↗</span></Link>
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
