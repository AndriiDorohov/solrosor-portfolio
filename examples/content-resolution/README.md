# Bilingual content resolution — runnable example

[Back to portfolio](../../README.md)

An independently authored, deliberately small Python illustration inspired by SOLROSOR's locale-aware content delivery. It is not extracted production code and is not a Django, Wagtail or HTTP implementation. All records are synthetic. The Python core requires no network, database, credentials or external packages. The optional TypeScript checks require Node.js and the TypeScript compiler.

## Run locally

Requires Python 3.10 or later (verified with Python 3.13.5).

From the repository root:

```bash
cd examples/content-resolution
python3 content.py uk about
python3 content.py sv about
python3 -m unittest -v
```

The CLI outputs a JSON object and exits with status 0 for a matching published page. Missing, unsupported-locale and unpublished results return JSON null and status 1. Incorrect argument count returns status 2.

## Engineering intent

- Explicit locale selection: no silent cross-language fallback.
- Publication filtering: draft records are excluded from public results.
- Typed immutable fixture records and deterministic tests.
- Separation between the resolution function and the CLI.

Nine Python tests cover the Ukrainian and Swedish results, draft exclusion, missing records, locale boundaries and CLI behavior.

## Typed client contract

The TypeScript decoder accepts an unknown JSON value and distinguishes found, missing and invalid results. It rejects malformed fields, unexpected fields and a response for a different locale or slug. This is a client-side contract example, not authorization or a React application.

With Node.js 22 and TypeScript 5.8.3 installed, run in this directory:

```bash
tsc --project tsconfig.json
node --test contract.test.cjs
```

Seven tests include three integrations with the real Python CLI. Verified locally on 14 December 2026: Python 3.13.5 (9/9), Node.js 22.16.0 and TypeScript 5.8.3 (strict compilation and 7/7 tests).

## Container and CI illustration

The [Dockerfile](Dockerfile) describes a non-root Python CLI image that runs its Python unit tests during the build. With Docker available, run:

```bash
docker build --tag solrosor-content-demo .
docker run --rm --network none --read-only solrosor-content-demo sv about
```

The [manual CI template](ci.yml.example) illustrates read-only repository access, a commit-pinned checkout, a bounded job timeout, Python tests, TypeScript checks and a container smoke run. It is not an active workflow; it does not deploy or publish an image. The Dockerfile and workflow have not been executed in the available local environment. The base image tag is intentionally illustrative rather than a production digest pin. Review dependencies and account billing before activating the template.

This example demonstrates one concept, not the security or complete routing semantics of the real platform.
