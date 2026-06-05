# SportShop — E-commerce Catalog

A portfolio project: a fully functional sports equipment store built with Vue 3 and TypeScript. Covers the full frontend stack — state management, routing, API integration, i18n, E2E tests, CI/CD, and error monitoring.

**Live demo →** _comming soon_

---

## Tech Stack

| | |
|---|---|
| Vue 3 + TypeScript | Composition API, `<script setup>`, strict mode |
| Pinia | Global state for cart and product catalog |
| Vue Router 4 | Client-side routing with lazy-loaded pages |
| Tailwind CSS | Utility-first styling, fully responsive |
| Vue I18n | English / Czech, switches without reload |
| swagger-typescript-api | API client generated from OpenAPI schema |
| Sentry | Error monitoring in production |
| Playwright | E2E tests for catalog, cart, and checkout flows |
| Docker | Multi-stage build, served with nginx |
| GitHub Actions | Lint → type-check → build → E2E on every push |

---

## Features

- Product catalog with filters (category, price range, in-stock) and sorting
- All active filters reflected in the URL — links are shareable and bookmarkable
- Product detail page with quantity selector
- Cart — slide-in drawer, persists across navigation
- Checkout form with client-side validation
- Language switcher EN / CS

---

## Highlights

**Pinia** — strict separation between stores and components. Stores own all state and derived data; components are purely presentational.

**Lazy-loaded routes** — every page is a dynamic `import()`, keeping the initial bundle minimal.

**URL-synced filters** — `watch` + `router.replace()` keeps query params and filter state in two-way sync. Filtered views are fully shareable.

**OpenAPI-first API layer** — `api/openapi.json` is the source of truth; `yarn generate:api` regenerates the typed client. No handwritten types for API responses.

**Sentry** — DSN via env variable, initialized before `app.mount()`, skipped gracefully if not set.

**CI** — lint, type-check, build, and Playwright on every push. Report uploaded as artifact on failure.

---

## Getting Started

```bash
yarn install
yarn dev        # http://localhost:5173
```

```bash
docker build -t sportshop .
docker run -p 8080:8080 sportshop   # http://localhost:8080
```

---

## Tests

```bash
yarn build && yarn preview   # app must be running
yarn test:e2e
```

Three suites: catalog filtering, cart flow, checkout form submission.

---

## Project Structure

```
src/
├── api/          # Auto-generated API client (do not edit)
├── components/   # cart/, product/, ui/
├── pages/        # HomePage, CatalogPage, ProductPage, CartPage, CheckoutPage
├── stores/       # Pinia: products.ts, cart.ts
├── router/
├── i18n/         # en.json, cs.json
└── types/
api/
└── openapi.json  # OpenAPI schema — source of truth
```
