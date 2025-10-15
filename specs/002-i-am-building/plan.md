# Implementation Plan: 24 Game — Next.js static site

**Feature spec**: `./spec.md`  
**Branch**: `002-i-am-building`  
**Created**: 2025-10-15

## Technical Context

- Target framework: Next.js (static site configuration / export)
- Hosting: static host or Vercel/Netlify/Cloudflare Pages (static asset hosting + SPA fallback)
- Data: embedded client-side only (no database)
- Responsiveness: UI must be responsive across common device widths (mobile/tablet/desktop)

### Unknowns / NEEDS CLARIFICATION

- None — user specified Next.js, no database, responsive site. All critical technical choices provided.

## Constitution Check

This section copies the minimal checks from the project constitution and evaluates compliance for this implementation.

- Keep it static: OK — Next.js can export a static site (next export) with client-side logic only.
- Single build output: OK — `next build` + `next export` writes to `out/` (or `dist/` if configured); ensure `package.json` maps `build` to produce the configured folder.
- Zero server runtime: OK — use static export, no server-side runtime required.
- Reproducible build: ADVISE — pin Next.js and dependencies in package.json; use lockfile.

## Gates / Early errors

- Gate: Build command must produce a single static output dir (`out/` or `dist/`) — PLAN: set `npm run build` to `next build && next export -o out` and document in README.
- Gate: SPA fallback for client-side routing — PLAN: configure hosting redirects (Vercel/Netlify) or add a 404 fallback for GitHub Pages.

## Phase 0: Research & Decisions

All technical clarifications were provided by the user. Research tasks are minimal:

1. Research best practice for safely evaluating arithmetic expressions client-side (safe parser strategy, avoid eval).
   - Task: Evaluate small, dependency-free expression parsers vs. implement a tiny shunting-yard evaluator.
2. Research recommended Next.js static-export configuration and SPA fallback approaches for popular hosts.
   - Task: Document `next.config.js` settings and hosting redirects for Vercel/Netlify/GitHub Pages.

Deliverable: `research.md` (contains chosen parser approach and hosting configuration recommendations)

## Phase 1: Design & Contracts

Prerequisite: `research.md` complete

1. data-model.md

- Entities (client-side only):
  - Round: numbers[4], timestamp, solved
  - Submission: expression, tokens, result, valid, message

2. contracts/

- This feature is purely client-side UI interactions; no server API endpoints required. If analytics or persistence are added later, create `/contracts/analytics.yaml` or similar.

3. quickstart.md

- Provide developer quickstart using Next.js dev server and build/export commands. Include commands to preview exported site.

4. Agent context update

- Run `.specify/scripts/bash/update-agent-context.sh copilot` (planned step) to update agent context with Next.js and safe-eval guidance.

## Phase 1 artifacts to create

- `/specs/002-i-am-building/research.md` — decisions on expression evaluation and hosting redirects
- `/specs/002-i-am-building/data-model.md` — extracted entities and validation rules
- `/specs/002-i-am-building/quickstart.md` — how to run dev/build/preview
- `/specs/002-i-am-building/contracts/` — empty placeholder (no server APIs required)

## Phase 2 (out of scope for this command)

- Implementation tasks, tests, CI/CD workflow, and optional deployment scripts.

## Paths and outputs

- Plan path: `/Users/winpassornratchakul/number_24/specs/002-i-am-building/plan.md`
- Research path: `/Users/winpassornratchakul/number_24/specs/002-i-am-building/research.md` (to be generated)

-----

Report: Plan created. No blocking constitution violations detected. Next: generate `research.md` and data-model/quickstart artifacts.
