# Bilingual community notices — full-stack demo

[Back to portfolio](../../README.md)

A local React and TypeScript interface consumes a read-only Django REST Framework API. The API serves fictional notices from an in-memory catalog. The live SOLROSOR platform separately uses server-side rendering, Wagtail, authentication and persistent storage.

```mermaid
flowchart LR
    Catalog["Synthetic notice catalog"] --> API["Read-only DRF API"]
    API --> Contract["Typed response decoder"]
    Contract --> UI["React UI"]
```

[Ukrainian desktop screenshot](screenshots/desktop-uk.png) · [Swedish mobile screenshot](screenshots/mobile-sv.png)

## Run locally

Use Python 3.13, uv and Node.js 24. Install the exact versions recorded in the lockfiles.

Terminal 1 from the portfolio root.

```bash
cd examples/full-stack/backend
uv venv --python 3.13
source .venv/bin/activate
uv pip sync --require-hashes requirements.lock
python manage.py test
python manage.py runserver 127.0.0.1:8000 --noreload
```

Terminal 2 from the portfolio root.

```bash
cd examples/full-stack/frontend
npm ci
npm test
npm run build
npm run dev
```

Open [the local demo](http://127.0.0.1:5173/). Vite proxies browser calls under `/api` to the loopback Django server. Keep both development servers bound to loopback.

Regenerate the Python lock after editing `requirements.in` with `uv pip compile --python-version 3.13 --universal --generate-hashes --no-annotate --no-header requirements.in -o requirements.lock`. Update npm dependencies through `npm install` and commit the resulting `package-lock.json`.

## API contract

- `GET /api/notices/uk/` and `GET /api/notices/sv/` return published notices with `slug`, `locale`, `title` and `summary`.
- Unsupported locales return HTTP 400. Write methods return HTTP 405.
- The API filters drafts and the client validates the response shape and requested locale.

Changing language aborts the previous request and updates the document language. The UI provides localized loading, empty and error states. Keyboard users can trigger retries and retain a meaningful focus position as the results update.

## Local validation

| Check | Result |
| --- | --- |
| Python 3.13.5, Django 5.2.20 and DRF 3.18.3 | 7 tests passed |
| Node.js 24, TypeScript 7 and Vite 8 | 5 contract tests passed, typecheck and build passed |
| Chromium | Ukrainian and Swedish, real API requests, keyboard focus, 320/390/768 px reflow, empty states and error recovery passed |
