# SOLROSOR — Community platform for Ukrainians in Sweden

SOLROSOR is a bilingual, mobile-first community website for Ukrainians living in Sweden. This portfolio presents the live platform’s architecture, engineering case studies and two runnable examples using fictional content.

[Visit the public beta](https://solrosor.se) · [Run the full-stack demo](examples/full-stack/README.md) · [Read the engineering case studies](docs/engineering.md)

![Ukrainian desktop view of the community notices demo](examples/full-stack/screenshots/desktop-uk.png)

[See the Swedish mobile view](examples/full-stack/screenshots/mobile-sv.png)

## Live platform and portfolio examples

| Live SOLROSOR platform | Portfolio examples |
| --- | --- |
| React Router SSR and TypeScript render Ukrainian and Swedish public pages. | React and TypeScript render a local, client-side community notices demo. |
| Django, DRF and Wagtail support editorial publishing and protected preview. PostgreSQL stores content. | A read-only DRF API serves an in-memory catalog with explicit locale selection and draft filtering. A standalone Python CLI illustrates the same publishing principles. |
| Docker Compose and Caddy support container delivery and HTTPS on a Linux VPS. | A Python CLI Dockerfile and an inactive CI template illustrate a non-root container and a test/build/smoke workflow. |

SOLROSOR is in active development. Public capabilities shown here include editorial pages, news and events. Membership workflows are in staged acceptance.

## Engineering

- [Architecture](docs/architecture.md) covers web rendering, the content API, editorial workflows and persistence.
- [Engineering case studies](docs/engineering.md) cover container releases, bilingual publishing and operational recovery.
- [Full-stack demo](examples/full-stack/README.md) includes locked dependencies, local setup and validation results.
- [Content resolution example](examples/content-resolution/README.md) includes Python unit tests, TypeScript contract tests and the container and CI illustration.

## Project ownership

[Andrii Dorokhov](https://github.com/AndriiDorohov) leads product and technical decisions, reviews changes and operates releases for SOLROSOR. Development uses AI-assisted workflows. The portfolio examples are independently written and use synthetic fixtures. The live platform’s implementation is private.
