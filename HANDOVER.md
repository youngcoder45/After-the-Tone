# HANDOVER.md

## Current State
**After the Tone** is a 3-level browser mystery game with a realistic smartphone interface, custom wallpaper, generated/local app icons, a website header & stats bar, a pinboard workspace, and a bottom-right progressive hint dock.

## Key Decisions
- **Multi-level progression**: 3 distinct cases in `src/data/levelsData.ts`:
  - **Case 01**: *The Orion Projection Room* (Mira Sen, 5 apps)
  - **Case 02**: *The Night Ferry* (Dr. Aris Thorne, 7 apps including Mail & Maps)
  - **Case 03**: *Signal at Blackwood Station* (Sora Takahashi, 9 apps including Voice Memos & Files)
- **Realistic phone UI**: Hardware chassis, side buttons, dynamic pill status bar, dusk wallpaper (`public/images/wallpaper.jpg`), squircle app icons (`public/icons/`), and a translucent dock.
- **No in-app spoilers**: No "Clue recorded" banners or icon badges. Pinned items show a checkmark + "Pinned" label so discovery is never indicated by color alone. Hints are on demand via `HintWidget`.
- **Website dashboard & stats**: Top level-switcher (`Case 01`–`Case 03`) and live stats bar (`Case Time`, `Total`, `Key Clues`, `Apps`, `Solved`, `Restart Case`, `Reset All`).

## Recent Update (Dec 21, 2026)
- **PNG backdrop**: Added `public/images/desk-backdrop.png` (generated desk-at-night illustration) and converted the corkboard to `public/images/corkboard.png`. Both are used by the site and pinboard instead of the SVG files (SVGs are kept in `public/images/` but no longer referenced).
- **Ambient environment**: `.game-backdrop` uses fixed animated layers: slow camera drift on the PNG, a gentle lamp-level flicker, and drifting dust motes. All motion is disabled by `prefers-reduced-motion: reduce`.
- **Ambient music**: `src/lib/soundEffects.ts` now synthesizes a quiet looping pad + air noise with the Web Audio API (no audio files, no external services). It starts on the first user gesture, fades out when sound is toggled off, and the existing Sound button controls both music and effects. Added `playPinSound` for pinning a clue.
- **Bug fixes / game feel**:
  - Case clock now runs only during the `phone` phase (stops in review/ending) and progress is flushed on `pagehide` / hidden tab.
  - Saved state with phase `ending` but no ending choice is repaired to `phone` instead of showing a blank screen.
  - Calendar week strip is computed from each case's `statusDate` (was hardcoded to Oct 14–20 for every case).
  - Maps pin layout supports more than two pins and has an SVG title/label.
  - Clue surfaces in Notes, Mail, Photos, Files, Calendar, Maps, Messages, and Voice Memos are keyboard accessible (`role`, `tabIndex`, Enter/Space) and show a checkmark + "Pinned" badge when discovered.
  - Messages thread header shows an "Unread" text label instead of a color-only dot, and a 44px "Pin this conversation to the board" button appears in highlighter mode.
  - Pinboard: touch dragging works (`touch-action: none`), pointer cancel/lost capture handled, half-finished marker selection clears when switching tools, and the top bar notes when all key clues are pinned.
  - Highlighter hint strip now also appears on the phone home screen.
  - Added a "Case closed" stamp on the ending screen.
- **Highlighter rework (Dec 21, 2026)**: Highlighter now works on every item in every app (message threads, notes, photos, calendar events, emails, map pins, voice memos, files), not only clue-bearing items. `getClueCatalog` in `src/data/levelsData.ts` creates a board card for every item: catalog entries keep their hand-written text, other items get a card from their own content. Review now unlocks only when all required clues are pinned **and** every required clue has at least one Red Marker line on the board (`isReviewReadyForLevel` in `src/lib/gameState.ts`). Invalid non-catalog pin ids are now allowed when loading saved state. Review/submit guards, dock button, command bar button, and pinboard status all use this rule.

## Checks & Verification
Verified with `npx tsc --noEmit`, `npm run lint`, and `npm run build` (all passed). Static export was generated in `out/`.

## Remaining / Manual Testing
- Manual browser walkthrough across all 3 cases on desktop and mobile viewports (`<= 520px`).
- A browser was not available in this environment, so the visual backdrop/dust animation and the synthesized ambient music were not observed or heard; please check them manually.
