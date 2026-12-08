# Event Noti Workspace

An evolving frontend for the event-notification platform. It separates working integrations from planned notification operations instead of presenting invented metrics as live data.

## Stack

- React 19 + TypeScript
- Vite 8
- Lucide icons
- CSS design tokens and responsive layouts

The Pulse screen is an explicitly labeled architecture preview, not telemetry. Catalog is the current live screen: it calls `GET /bff/catalog/products` after checking `GET /bff/session`. It shows loading, empty, unauthorized, forbidden, and unavailable states and never silently substitutes fixture products. Sign-in uses the Gateway's OIDC authorization-code flow; sign-out posts the session's CSRF token. No bearer or refresh token is stored in the browser.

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

## Design direction

- Event-delivery workspace rather than a generic commerce-admin dashboard: a dark signal map, editorial typography, acid-lime accents, and a clear live-versus-planned boundary.
- No fictitious order tables, revenue charts, user names, delivery counts, or health status.
- Keyboard-accessible navigation, skip link, visible focus states, responsive catalog table, and reduced-motion support.
- No browser-stored bearer tokens and no API fields inferred beyond the existing project contracts.
