# Quickstart — 24 Game (Next.js static export)

Prerequisites: Node.js (16+ recommended), npm or pnpm/yarn

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build and export static site

```bash
npm run build   # expected to run: next build && next export -o out
npm run preview # optional: serve the `out/` directory for preview
```

4. Deploy

- Deploy the `out/` directory to any static host. For Netlify, include a `_redirects` file with `/* /index.html 200` for SPA fallback.
