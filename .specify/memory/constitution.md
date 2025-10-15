# Project Constitution — Minimal static web app

Purpose: Provide a minimal, unopinionated constitution for a static web app. This file documents the project's essential build, routing, asset, and deployment requirements so automated tools and humans have a single source of truth.

## Essential Principles

- Keep it static: app assets are HTML/CSS/JS and static resources (images, fonts, icons).
- Single build output: a single directory (default: `dist/` or `build/`) contains everything required to serve the site over a static file host or CDN.
- Zero server runtime: no server-side rendering or dynamic backend required for core functionality. If dynamic features are needed, use APIs (serverless or external) separately.
- Reproducible build: builds must be deterministic given the same inputs and pinned dependency versions.

## Project layout (minimum)

- Source: `src/`
- Static assets: `public/` or `static/` (copied verbatim to build output)
- Build output: `dist/` or `build/` (single directory for deployment)

Example minimal tree:

- src/index.html
- src/main.js (or index.js)
- src/styles.css
- public/*  (images, robots.txt, favicon)

## Build contract

- Required command: `npm run build` (or `pnpm build` / `yarn build`) must produce the build output directory defined above.
- Build exit codes: 0 on success, non-zero on failure.
- Build artifacts: all HTML, CSS, JS, fonts, and assets necessary to serve the site from the build directory.

If the project uses a common static-site tool (Vite, Next.js export, Gatsby, Hugo, etc.), `npm run build` should run the tool's static build/export command and write to `dist/` (document in README if different).

## Routing and client-side navigation

- Root: `index.html` serves as the SPA entry point when client-side routing is used.
- Static routes: files placed under the build directory are served at path = relative path (e.g., `dist/about/index.html` → `/about/`).
- SPA fallback: when using client-side routing, the hosting configuration must rewrite unknown paths to `index.html` (e.g., Netlify `_redirects`, Vercel, GitHub Pages 404 fallback).

## Assets and caching

- Use content-hashed filenames for long-lived caching (e.g., `app.abc123.js`) and include an HTML reference to the current filename produced by the build.
- Ensure proper Content-Type and caching headers are configured on the host (set via CDN/hosting config, not in repo).

## Development and preview

- `npm start` or `npm run dev` should run a local static dev server with live reload when possible.
- `npm run preview` (optional) should serve the production build locally from the build directory for validation.


## Tests & quality gates (minimal)

- Linting: optional but recommended. If present, `npm run lint` should exit non-zero when issues are found.
- Basic visual/smoke test: `npm run preview` + curl/HTTP check to confirm status 200 for `/` and key static files.

## Governance

- Amendments: update this file and bump the version line below; a simple PR with description is sufficient for small projects.

**Version**: 1.0.0 | **Ratified**: 2025-10-15 | **Last Amended**: 2025-10-15
