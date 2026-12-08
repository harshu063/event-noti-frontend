# Signal Lane Operations Console

An operations frontend for catalog, orders, payments, notifications, and service health.

## Stack

- React 19 + TypeScript
- Vite 8
- Lucide icons
- CSS design tokens and responsive layouts

The overview dashboard still uses local fixture data. The catalog screen calls the browser-only `GET /bff/catalog/products` gateway route after checking `GET /bff/session`. It shows loading, empty, unauthorized, forbidden, and unavailable states and never silently replaces a failed API response with fixture products. Sign-in uses the gateway's OIDC authorization-code flow; sign-out posts the session's CSRF token. No bearer or refresh token is stored in the browser.

## Run locally

```powershell
npm install
npm run dev
```

Vite proxies `/api`, `/bff`, `/oauth2`, and `/login` to `http://localhost:8080` in development. Set `GATEWAY_TARGET` to override that target. Production hosting must provide a same-origin reverse proxy for these paths. Set `BROWSER_SESSION_ENABLED=true` and matching `AUTH_OIDC_CLIENT_SECRET` on the gateway, and `AUTH_BOOTSTRAP_CLIENT_ENABLED=true` with the same secret on AuthenticationService. Local HTTP development additionally requires `BROWSER_COOKIE_SECURE=false`; keep the default secure cookie in HTTPS deployments. The gateway callback is `http://localhost:8080/login/oauth2/code/platform-bff` in local development.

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
