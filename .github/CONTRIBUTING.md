# Contributing to After the Tone

Thanks for contributing! This project follows the conventions in `AGENTS.md`.

## Before you start

- Read `AGENTS.md` — it covers technical constraints, design conventions, accessibility rules, story/clue rules, and version control policy.
- Keep dependencies minimal (`next`, `react`, `react-dom`, TypeScript, ESLint only).
- No backend, database, accounts, external APIs, analytics, paid services, or live AI calls.
- Assets: original local CSS, inline SVGs, and locally generated raster images under `public/` only. No external image/font CDNs.

## How to contribute

1. Fork the repo and create a branch from `main`.
2. Make your change. Keep it scoped and small.
3. Run the checks: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
4. Open a pull request against `main`. Use the PR template and fill in the verification checklist.
5. A maintainer will review. After a significant change (>100 lines added/removed), commit with a clear, scoped message per `AGENTS.md`.

## Pull request checklist

- [ ] `npx tsc --noEmit`, `npm run lint`, and `npm run build` all pass
- [ ] Tested on desktop (centered phone frame, max-width 400px)
- [ ] Tested on mobile (<= 520px, full-width scrollable, no fixed-height clipping)
- [ ] `prefers-reduced-motion: reduce` respected
- [ ] Semantic buttons, `:focus-visible` outlines, 44px touch targets
- [ ] No new external dependencies or CDN assets
- [ ] No fake functional controls
- [ ] `localStorage` used defensively with try/catch + fallback notice

## Code of conduct

Be respectful and constructive. Harassment, spam, and low-effort noise are not welcome.
