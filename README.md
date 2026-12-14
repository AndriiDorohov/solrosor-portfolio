# SOLROSOR — Community platform for Ukrainians in Sweden

**Technical portfolio · Public beta · Active development**

[Visit SOLROSOR](https://solrosor.se) · [Architecture](docs/architecture.md) · [Engineering case studies](docs/engineering.md) · [Runnable Python example](examples/content-resolution/README.md) · [Full-stack demo (preview)](examples/full-stack/README.md)

SOLROSOR is a bilingual, mobile-first community website for Ukrainians living in Sweden. It brings Ukrainian- and Swedish-language editorial content, community information and practical resources into a single accessible experience.

This repository is a technical showcase of an independently operated application, not a distribution of its private source code. The live product and this portfolio evolve at different rates.

## Product scope

- Ukrainian and Swedish public pages with server-side rendering.
- CMS-managed editorial content, news, events and public information.
- Responsive layouts and keyboard-accessibility testing.
- Protected editorial preview for unpublished content.

The platform is in active development. Membership and related administrative capabilities are under staged acceptance; live personal-data intake is not presented as an available feature.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Web | React, TypeScript, React Router SSR |
| Backend and content | Python, Django, Django REST Framework, Wagtail |
| Data | PostgreSQL |
| Infrastructure | Linux, Docker Compose, Caddy, VPS hosting |
| Delivery | Git, GitHub Actions, container-based releases |
| Quality | Backend and frontend tests, Playwright, accessibility checks |

## Architecture at a glance

```mermaid
flowchart TD
    Browser[Browser] --> Edge[Caddy / HTTPS]
    Edge --> Web[React Router SSR]
    Web --> API[Django REST Framework]
    API --> CMS[Wagtail / Django]
    CMS --> DB[(PostgreSQL)]
```

The public web application handles user-facing routes and rendering. Django and Wagtail manage editorial content, publication state and translation-aware content resolution. The diagram is deliberately conceptual; it is not a production network or access-control map.

## Engineering focus

- Separate web rendering from editorial content management.
- Use containerized infrastructure and repeatable development workflows.
- Validate meaningful changes through automated checks and controlled releases.
- Preserve unpublished content boundaries, privacy and recovery options.
- Reduce unnecessary rebuilds while retaining release verification.

See [engineering case studies](docs/engineering.md) for the reasoning behind these decisions and their trade-offs.

## Project ownership and development

Project owner: [Andrii (@AndriiDorohov)](https://github.com/AndriiDorohov).

The project is developed as a hands-on full-stack and DevOps portfolio with AI-assisted engineering workflows. The owner defines product direction, reviews changes and operates the release process. The showcase describes the project architecture and engineering practices rather than claiming that every implementation was written manually.

## Repository status

This edition contains architecture and engineering documentation plus a small, independently written [runnable Python example](examples/content-resolution/README.md) with Python and TypeScript contract tests (16 passing tests locally). It uses synthetic records and illustrates a concept rather than reproducing the private implementation. A non-active Docker/CI illustration is included; its container and hosted CI execution remain unverified. A [React/TypeScript + Django REST Framework demo](examples/full-stack/README.md) is prepared, with nine additional isolated tests passing. Framework installation, HTTP integration tests, frontend build and browser acceptance remain pending; this is a source preview, not a verified runnable release. No production configuration, credentials or user records are distributed here.

Last reviewed: 14 December 2026.
