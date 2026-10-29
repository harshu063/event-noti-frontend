# Signal Lane Operations Console

An operations frontend for catalog, orders, payments, notifications, and service health.

## Stack

- React 19 + TypeScript
- Vite 8
- Lucide icons
- CSS design tokens and responsive layouts

The first slice is a fully interactive, accessible operations dashboard using local fixture data. Production API calls intentionally remain unconnected until the versioned gateway routes and browser-session/BFF contract are approved.

## Run locally

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run build
npm run lint
```

## Design choices

- Dense but calm operational dashboard with a warm neutral canvas, pine action colour, and meaningful status colour.
- Keyboard-accessible buttons, labelled search, skip link, visible focus states, responsive table handling, and reduced-motion support.
- No browser-stored bearer tokens and no API fields inferred beyond the existing project contracts.
