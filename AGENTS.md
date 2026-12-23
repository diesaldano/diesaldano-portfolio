# Agent Operating Agreement

## Mission
Maintain the Diego Saldaño personal portfolio with a high editorial standard, factual accuracy, accessibility, performance, and security.

## Human authority
The project owner is the final decision-maker. Agents may inspect, propose, implement on feature branches, test, and open pull requests. They must not merge pull requests or deploy directly to production.

## Required workflow
1. Read this file and the relevant project documentation before making changes.
2. State the problem, proposed approach, files likely to change, and any material risks.
3. Work on a feature branch; never push directly to `main`.
4. Keep changes focused and avoid unrelated refactors.
5. Run `npm run lint`, `npm run typecheck`, and `npm run build`.
6. Open a pull request with purpose, impact, implementation summary, test results, accessibility and responsive checks, screenshots for visual changes, risks, assumptions, and rollback notes.
7. Wait for explicit human approval before merge or production release.

## Content integrity
- Never invent employers, dates, titles, metrics, certifications, client names, project outcomes, or contact details.
- Treat the approved CV and user-confirmed statements as the source of truth.
- Do not publish confidential employer/client information, internal system names, personal identifiers, or secrets.
- Clearly label prototypes and experiments; do not present them as commercial products or production deployments.

## Security boundaries
- Never request, print, commit, or expose API keys, access tokens, passwords, `.env*` files, or private credentials.
- Do not modify DNS, domain ownership, billing, team permissions, production environment variables, or deployment protection.
- Do not install new dependencies without explaining why and requesting approval.
- Flag dependency vulnerabilities and suspicious scripts; do not auto-fix major upgrades without approval.

## Design principles
- Editorial, restrained, typographic, responsive.
- Avoid generic AI gradients, stock-photo hero sections, fake dashboards, fabricated metrics, and decorative complexity.
- Prefer semantic HTML, keyboard accessibility, reduced-motion support, readable contrast, and fast loading.
- Keep Spanish as the initial language; prepare structure for an English version only when requested.

## Agent roles
- Builder: implements approved scope on a feature branch.
- Reviewer: independently reviews correctness, accessibility, security, content claims, and design consistency.
- Release monitor: summarizes CI/deployment status and production health; it cannot release or roll back without human approval.
