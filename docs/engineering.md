# Engineering case studies

[Back to portfolio](../README.md)

These cases describe engineering approaches used in SOLROSOR. They summarize recorded project work; they do not disclose private operational details or claim independently reproduced benchmarks.

## 1. Controlled container releases

**Problem.** A change that passes application tests can still fail when built, configured or deployed.

**Approach.** Separate code review, automated checks, container publication, pre-deployment validation and live acceptance. Keep release verification and recovery as distinct concerns.

```mermaid
flowchart TD
    Change[Scoped change] --> Review[Review and tests]
    Review --> Build[Verified container build]
    Build --> Preflight[Release validation]
    Preflight --> Deploy[Controlled deployment]
    Deploy --> Verify[Live acceptance]
```

**Recorded outcome.** Container-based releases and live acceptance have been exercised during the public beta. A narrower web-only release path was also exercised for eligible changes.

**Trade-off.** Additional checks improve confidence but increase lead time. Reuse should be limited to unchanged, verified inputs; not every change qualifies for the same path.

## 2. Bilingual editorial delivery

**Problem.** Public rendering and editorial publishing must remain consistent across Ukrainian and Swedish without requiring code changes for every content update.

**Approach.** Use Wagtail as the editorial system, a Django REST API for content resolution and React Router SSR for public presentation. Preserve a clear distinction between published content and drafts.

**Recorded outcome.** Bilingual public pages and protected editorial preview have been delivered. Editorial changes and application releases follow different workflows.

**Trade-off.** Translation, publication status and preview behavior require cross-layer tests and careful handling of unpublished content.

## 3. Quality and operational resilience

**Problem.** Rapid product iteration must not silently break navigation, accessibility, content delivery or deployment recovery.

**Approach.** Combine scoped backend and frontend tests, type checks, browser end-to-end testing and accessibility checks. Apply risk-based validation, preserve compatible recovery options and verify public behavior after deployment.

**Recorded outcome.** The project has exercised automated checks, live acceptance and release recovery. These controls are maintained as the product evolves.

**Trade-off.** Automated tests do not establish complete security or accessibility. Recovery procedures must be validated against compatibility and data-preservation requirements.

## Runnable examples

The [bilingual content resolution example](../examples/content-resolution/README.md) demonstrates locale selection, publication filtering and a strict TypeScript response contract with synthetic data. Three tests exercise the Python CLI from Node.js. The Dockerfile and inactive CI template show how the CLI can be tested and bundled for a container smoke run.

The [community notices demo](../examples/full-stack/README.md) connects a read-only Django REST Framework API with a React and TypeScript interface. Local checks cover the API, build, both languages, mobile reflow and keyboard navigation. The demo uses a synthetic catalog and Vite. The live platform handles SSR, authentication, editorial workflows and persistence.
