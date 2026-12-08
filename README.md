# Signal Lane Operations Console

An operations frontend for catalog, orders, payments, notifications, and service health.

## Stack

- React 19 + TypeScript
- Vite 8
- Lucide icons
- CSS design tokens and responsive layouts

The overview dashboard still uses local fixture data. The catalog screen calls the real `GET /api/v1/products` gateway route and shows loading, empty, unauthorized, forbidden, and unavailable states. It never silently replaces a failed API response with fixture products.

## Run locally

```powershell
npm install
npm run dev
```

Vite proxies `/api` to `http://localhost:8080` in development. Set `GATEWAY_TARGET` to override that target. Production hosting must provide a same-origin `/api` reverse proxy. The gateway currently requires `catalog.read`; the browser BFF/session is not yet implemented, so a normal browser session will receive `401` until that boundary is in place. No bearer token is kept in browser storage.

The current list DTO has no reliable currency and the endpoint has no pagination. For that reason, the catalog screen shows product identity and description, not a guessed price or a production-scale catalog search.

## Verification

```powershell
npm run build
npm run lint
npm test
```

## Design choices

- Dense but calm operational dashboard with a warm neutral canvas, pine action colour, and meaningful status colour.
- Keyboard-accessible buttons, labelled search, skip link, visible focus states, responsive table handling, and reduced-motion support.
- No browser-stored bearer tokens and no API fields inferred beyond the existing project contracts.
