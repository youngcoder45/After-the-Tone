# AGENTS.md

Project rules and conventions for **After the Tone**.

## Technical Constraints
- Framework: Next.js (App Router) with TypeScript and static export (`output: "export"`).
- Architecture: Client-side only. No backend, database, accounts, external APIs, analytics, or paid services.
- No live AI calls.
- Dependencies: Keep minimal (`next`, `react`, `react-dom`, TypeScript, ESLint).
- Assets: Original local CSS, inline SVGs, and locally generated raster images under `public/` only. No external image/font CDNs.
- Controls: Do not create fake functional controls (e.g., no play button on the Music playlist).
- Persistence: Use `localStorage` defensively (`try/catch`) with a clear fallback notice if unavailable.

## Design Conventions
- Backdrop outside phone: Flat charcoal / muted blue (`#1b222c`, `#232c38`).
- Phone screen: Warm off-white / paper gray (`#f4f2ed`, `#ffffff`) with dark ink text (`#1b1e23`).
- Single main accent: Muted blue (`#29527a`).
- Typography: System sans-serif inside the phone; Georgia serif for introduction, review, and ending prose.
- No gradients, neon glow, emojis, or decorative status dots.
- Responsive behavior: Centered phone frame on desktop (`max-width: 400px`), full-width scrollable layout on mobile (`<= 520px`) without fixed-height clipping.

## Accessibility & Usability
- All actions must use semantic `<button>` elements with clear accessible names and visible `:focus-visible` outlines.
- Minimum touch target height/width of `44px` for interactive controls.
- Never rely on color alone to indicate discovered clues (pair with text and checkmark icons).
- Provide `role="img"`, `aria-label`, and `<title>` on inline SVG photo illustrations.
- Respect `prefers-reduced-motion: reduce`.

## Story & Clue Rules
- Required clues (`messages`, `notes`, `photos`) must be marked discovered only when the player opens the specific relevant item, not merely the app icon.
- Keep the review screen concise and neutral, summarizing only facts present in the phone.
- Both endings (A and B) must remain restrained and balanced without labeling either as right or wrong.

## Version Control
- This repo is a git repository. After making a significant change(>100lines of code add/del), commit the work with a clear, scoped commit message that describes what changed.
- Leave generated build output (`out/`) and caches (`.next/`) to the existing `.gitignore` rules; do not force-add ignored files.
- Keep the hidden `.freebuff/project-id` file untouched and uncommitted.

## Codebase Graph (graphify)
- `graphify` (v0.9.132) is installed at `~/.local/bin/graphify` and indexes this project under `graphify-out/`.
- After code changes that add/remove/rename components or modules, refresh the graph with:
  `graphify update /home/aditya/Documents/github-1/60bigday/phone --force`
  (no API cost, no LLM needed).
- Useful read-only queries:
  - `graphify explain "PageShell"` — plain-language explanation of a node and its neighbors
  - `graphify path "A" "B"` — shortest path between two nodes in graph.json
  - `graphify section "X"` — print the text of a Markdown section
  - `graphify diagnose multigraph` — report same-endpoint edge collapse risk
- The generated `graph.json`, `graph.html`, and `GRAPH_REPORT.md` live in `graphify-out/` and are gitignored build/cache output; do not commit them.
