# HANDOVER.md

## Current State
The first complete, self-contained version of **After the Tone** has been implemented as a static client-side Next.js + TypeScript application.

## Key Decisions
- **Static export (`output: "export"`)**: Configured in `next.config.ts` so the game has zero backend dependencies and can be served statically or run with `npm run dev`.
- **Clue discovery gating**: Opening an app icon alone does not mark a clue as found. Players must open Aarav's thread in Messages, the `"If the room is open"` note in Notes, and the `"Negatives — Projection Room"` image in Photos.
- **No fake controls**: The Music app displays Mira's offline playlist (`Late Train / Darkroom`) without a non-functional play button or scrubber.
- **Safe `localStorage` persistence**: Progress is stored under `after-the-tone-case-v1` with a capability check; if storage is blocked, the UI informs the player that refreshing restarts the case.

## Files Created
- `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`
- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`
- `src/data/caseData.ts`
- `src/lib/gameState.ts`
- `src/components/Icons.tsx`
- `src/components/PhoneShell.tsx`
- `src/components/StoryScreens.tsx`
- `src/components/apps/MessagesApp.tsx`
- `src/components/apps/NotesApp.tsx`
- `src/components/apps/PhotosApp.tsx`
- `src/components/apps/CalendarApp.tsx`
- `src/components/apps/MusicApp.tsx`
- `AGENTS.md`, `HANDOVER.md`, `README.md`

## Setup Commands
```bash
npm install
npm run dev
```

## Checks & Verification
See final check results after running `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

## Remaining / Manual Testing
- Manual browser walkthrough on desktop and mobile viewports to verify scroll behavior, focus ring visibility, and both ending paths.
