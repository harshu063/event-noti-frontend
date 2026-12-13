# Event Noti Workspace

An evolving frontend for the event-notification platform. It separates working integrations from planned notification operations instead of presenting invented metrics as live data.

## Table of contents

- [What does this app do?](#what-does-this-app-do)
- [Services in this project](#services-in-this-project)
- [Stack](#stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [How to run](#how-to-run)
- [Verification](#verification)
- [Design direction](#design-direction)
- [Current scope](#current-scope)
- [Author](#author)

## What does this app do?

It provides the Event Noti browser workspace. The live catalog view reads products through the gateway's authenticated BFF route; the Pulse/notification areas are labeled architecture previews until notification query APIs exist.

## Services in this project

| Repository | Responsibility |
| --- | --- |
| [API-GATEWAY](https://github.com/harshu063/API-GATEWAY) | BFF session, OIDC flow, API routes. |
| [AuthenticationService](https://github.com/harshu063/AuthenticationService) | Sign-in, accounts and OIDC issuer. |
| [products-categories-service](https://github.com/harshu063/products-categories-service) | Live catalog data. |
| [order-service](https://github.com/harshu063/order-service) | Orders and customer reads. |
| [PaymentService](https://github.com/harshu063/PaymentService) | Payment attempts and callbacks. |
| [notification-service](https://github.com/harshu063/notification-service) | Event inbox; delivery operations planned. |
| [service-discovery](https://github.com/harshu063/service-discovery) | Optional Eureka registry. |
| [event-noti-frontend](https://github.com/harshu063/event-noti-frontend) | This browser workspace. |

## Stack

- React 19 + TypeScript
- Vite 8
- Lucide icons
- CSS design tokens and responsive layouts

The Pulse screen is an explicitly labeled architecture preview, not telemetry. Catalog is the current live screen: it calls `GET /bff/catalog/products` after checking `GET /bff/session`. It shows loading, empty, unauthorized, forbidden, and unavailable states and never silently substitutes fixture products. Sign-in uses the Gateway's OIDC authorization-code flow; sign-out posts the session's CSRF token. No bearer or refresh token is stored in the browser.

## Getting started

Install a current Node.js release compatible with Vite 8 and npm. Start AuthenticationService (8081), catalog (8082), and API Gateway (8080) for the live signed-in catalog journey. See each linked repository for its database and auth setup.

## Configuration

The development proxy in [`vite.config.ts`](vite.config.ts) forwards `/api`, `/bff`, `/oauth2`, and `/login` to `GATEWAY_TARGET` (default `http://localhost:8080`). The gateway and auth service must share the configured OIDC client secret; never expose it to Vite/browser environment variables.

## How to run

```powershell
npm ci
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

## Current scope

Catalog is connected to live backend data. Notification history, delivery operations, order checkout, and payment views need backend contracts/integration before they should be presented as live workflows.

## Author

Harsh Gehlot
