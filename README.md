# diesaldano.com.ar — Personal Portfolio

Portfolio personal editorial de Diego Saldaño. Primera versión de trabajo.

## Stack
- Next.js App Router + React + TypeScript
- CSS propio, sin dependencia de UI
- Vercel para hosting y deployments
- GitHub para control de versiones y revisión

## Requisitos
- Node.js 20.9+
- npm

## Desarrollo local
```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

## Validaciones
```bash
npm run lint
npm run typecheck
npm run build
```

## Publicación
1. Los cambios se validan primero en una Preview Deployment.
2. Revisar visualmente el sitio y aprobar el contenido antes de integrar cambios a main.
3. Asociar el dominio desde Project Settings → Domains y aplicar únicamente los registros DNS que Vercel indique.

## Antes de publicar
- Reemplazar CONTACT_EMAIL en app/page.tsx por una dirección profesional confirmada.
- Confirmar texto, fechas, responsabilidades y stack de experiencia.
- Agregar enlaces reales de LinkedIn y GitHub.
- Revisar qué proyectos pueden publicarse sin revelar información confidencial de empleadores o clientes.
- Confirmar titularidad y disponibilidad del dominio.

## Flujo de cambios supervisados
- Todo cambio funcional se trabaja en una rama.
- El agente debe explicar alcance, archivos y riesgos antes de modificar.
- CI debe pasar: lint, typecheck y build.
- Se abre Pull Request con resumen, pruebas y capturas cuando aplique.
- El fundador revisa y aprueba el merge a main.
- main es la única rama autorizada para producción.

Los agentes no deben publicar directamente a producción, cambiar DNS, leer secretos o modificar configuración de billing.
