# Bilingual community notices — full-stack demo

[Back to portfolio](../../README.md)

A small, independently written local demonstration of a React/TypeScript frontend consuming a Django REST Framework API. All notices are fictional. No production code, credentials, data intake, user accounts or database are included. The frontend is a client-rendered Vite example, not the production SSR application.

```mermaid
flowchart LR
    UI[React UI] --> Contract[Typed response decoder]
    Contract --> API[DRF read-only API]
    API --> Catalog[Synthetic notice catalog]
```

## Run locally (acceptance pending)

Use Python 3.14 and Node.js 24. Install dependencies in a local virtual environment and the local npm project. Dependency declarations follow the framework versions recorded in the source project's dependency manifests; independent registry resolution and lockfile generation are pending.

Terminal 1 (from the portfolio root):

```bash
cd examples/full-stack/backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py test
python manage.py runserver 127.0.0.1:8000 --noreload
```

Terminal 2 (from the portfolio root):

```bash
cd examples/full-stack/frontend
npm install
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:5173/. The Vite development proxy forwards /api to the loopback backend. The two processes are for local learning only, not public hosting. No CORS configuration or secrets are needed. Do not bind these development services to a public interface.

## API contract

- GET /api/notices/uk/ or /api/notices/sv/: an array of published notices with slug, locale, title and summary.
- Unsupported locale: HTTP 400.
- Write methods: HTTP 405.
- Drafts are excluded by the backend, not merely hidden in the browser.

The frontend validates unknown JSON at runtime, rejects cross-locale responses and handles loading, empty and error states. Language switching cancels the old request. Native buttons, document language and keyboard focus styles are included as accessibility-oriented design, not verified conformance.

## Validation status — 14 December 2026

| Check | Result |
| --- | --- |
| Python catalog tests, Python 3.13.5 | 4/4 PASS |
| TypeScript strict contract compilation, 5.8.3 | PASS |
| Node.js 22.16.0 contract tests | 5/5 PASS |
| Django/DRF request tests | Prepared; not run |
| React typecheck, Vite build and browser smoke | Not run |
| Dependency resolution and lockfile | Pending |

The available environment lacked Django, DRF and React; package registry access was unavailable. The isolated catalog/contract tests do not establish end-to-end functionality. Before describing this demo as runnable and verified, install dependencies, commit the generated lockfile after review, run the framework tests and build, then manually check both languages, retry/error behavior, and keyboard navigation.

The separate [content resolution example](../content-resolution/README.md) remains the dependency-light verified example.
