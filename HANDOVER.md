# HANDOVER.md

## Current State
**After the Tone** has been expanded into a 3-level browser mystery game with a realistic smartphone interface, custom wallpaper, generated/local squircle app icons, a website header & live stats bar, and a bottom-right progressive hint dock.

## Key Decisions
- **Multi-level progression**: Implemented 3 distinct cases in `src/data/levelsData.ts`:
  - **Case 01**: *The Orion Projection Room* (Mira Sen, 5 apps)
  - **Case 02**: *The Night Ferry* (Dr. Aris Thorne, 7 apps including Mail & Maps)
  - **Case 03**: *Signal at Blackwood Station* (Sora Takahashi, 9 apps including Voice Memos & Files)
- **Realistic phone UI**: Added hardware chassis, side buttons, dynamic pill status bar, custom dusk wallpaper (`public/images/wallpaper.jpg`), squircle app icons (`public/icons/`), and translucent dock.
- **No in-app spoilers**: Removed in-app "Clue recorded" banners and icon badges so apps behave like an authentic phone; hints are provided on demand via the fixed bottom-right `HintWidget`.
- **Website dashboard & stats**: Added top level-switcher (`Case 01`–`Case 03`) and live stats bar (`Case Time`, `Total Played`, `Evidence`, `Apps Opened`, `Cases Solved`, `Restart Case`, `Reset All`).

## Checks & Verification
Run `npx tsc --noEmit && npm run lint && npm run build` to verify TypeScript, ESLint, and Next.js static export.

## Remaining / Manual Testing
- Manual browser walkthrough across all 3 cases on desktop and mobile viewports (`<= 520px`).
