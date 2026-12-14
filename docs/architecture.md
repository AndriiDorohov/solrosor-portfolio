# Architecture overview

[Back to portfolio](../README.md)

## Design goals

SOLROSOR is designed around bilingual editorial publishing, mobile-first usability, maintainability and economical operation. It uses a conventional web/API/CMS/data split rather than introducing a distributed platform without a demonstrated need.

```mermaid
flowchart LR
    Visitor[Public visitor] --> Web[React Router SSR]
    Web --> Content[Content API]
    Editor[Authorized editor] --> CMS[Wagtail CMS]
    Content --> Django[Django application]
    CMS --> Django
    Django --> DB[(PostgreSQL)]
```

This diagram illustrates logical responsibilities. It deliberately omits host topology, protected routes, operational access details and private configuration.

## Component responsibilities

| Component | Responsibility |
| --- | --- |
| React Router SSR | Public routes, server-rendered pages, responsive UI |
| TypeScript | Typed web application and component contracts |
| Django REST Framework | Content API boundary |
| Django / Wagtail | Content models, editorial workflow, publication state and localization |
| PostgreSQL | Relational persistence |
| Caddy | HTTPS and reverse proxy |
| Docker Compose | Containerized service orchestration |

## Key decisions

**Server-side rendering:** Render public pages on the server for meaningful initial HTML and a clear separation between rendering and editorial content. SSR adds server-runtime and caching complexity compared with a static site.

**Headless editorial workflow:** Keep public presentation in React and content management in Wagtail. Editors can manage content without directly editing frontend source. This creates an API contract that requires coordinated validation.

**Relational storage:** Use PostgreSQL for structured content and relationships. Database changes need migration planning and recovery awareness.

**Single-host container orchestration:** Use Docker Compose and a reverse proxy instead of Kubernetes for the current scale. This reduces operational overhead but does not provide multi-host high availability.

## Privacy and accessibility

The project uses protected editorial preview, access controls and MFA in its administrative workflows. Unpublished content is not intended for public delivery. Privacy-sensitive workflows require separate acceptance before real-data intake.

Keyboard navigation, responsive reflow and automated accessibility checks are part of the development approach. Automated checks are not a claim of full accessibility conformance.

## Scope of this document

This is a high-level architecture overview, not an installation guide, security certification or current production inventory. It contains no production configuration or private implementation details.
