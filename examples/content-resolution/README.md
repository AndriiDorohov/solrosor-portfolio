# Bilingual content resolution — runnable example

[Back to portfolio](../../README.md)

An independently authored, deliberately small Python illustration inspired by SOLROSOR's locale-aware content delivery. It is not extracted production code and is not a Django, Wagtail or HTTP implementation. All records are synthetic. No network, database, credentials or external packages are required.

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

Nine tests cover the Ukrainian and Swedish results, draft exclusion, missing records, locale boundaries and CLI behavior. The tests passed locally on 14 December 2026.

This example demonstrates one concept, not the security or complete routing semantics of the real platform.
