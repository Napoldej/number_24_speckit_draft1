# Research: expression evaluation and hosting for Next.js static export

## Decision: Use a small, well-tested expression parser library OR a minimal custom evaluator

**Rationale**: Evaluating user-entered arithmetic expressions must be safe (no arbitrary code execution) and reliable for operator precedence and parentheses. Two reasonable choices:

- Option A: Use a tiny, dependency-light parser library (e.g., mathjs is heavy; smaller libs exist like expr-eval). Pros: well-tested, less dev time. Cons: added dependency.
- Option B: Implement a minimal evaluator using the shunting-yard algorithm (no external dependency). Pros: minimal footprint, full control. Cons: more dev effort and testing.

Chosen: Option B (minimal evaluator) as default for this small game to avoid adding heavy deps; recommend vetting existing small libs if time constrained.

## Decision: Next.js static export + hosting redirects

**Rationale**: Next.js supports static export (`next export`) which produces an `out/` directory suitable for static hosts. Routing for SPA fallback varies by host.

- Vercel: native support for Next.js; prefer `vercel` deploy or `next export` with rewrites if necessary.
- Netlify: provide a `_redirects` file with `/* /index.html 200` to enable SPA fallback.
- GitHub Pages: use 404 fallback to `index.html` or configure pages to serve static `index.html` at routes.

Chosen: Document hosting options; recommend Vercel for simplest Next.js integration or Netlify/Cloudflare Pages with `_redirects`/rewrites.

## Deliverables
- Implement a small evaluator module with tests.
- Add hosting instructions to `quickstart.md` and example `_redirects` for Netlify.
