# HANDOVER.md

## Current State
**After the Tone** is a 5-level browser mystery game with a realistic smartphone interface, custom noir wallpaper, generated/local app icons, a noir charcoal/brass/oxblood game shell ("Noir Case Desk"), a case rail, a pinboard workspace, and a bottom-right progressive hint dock. Photos and Music use original locally generated raster artwork, the ambient bed is a locally composed noir loop (`public/audio/ambient-noir.mp3`), and the lock screen, homepage, briefing, review, and ending are presented as a case-desk dossier.

## Key Decisions
- **Multi-level progression**: 5 distinct cases split across `src/data/levelsData.ts` (Cases 01–03) and `src/data/extraLevelsData.ts` (Cases 04–05):
  - **Case 01**: *The Orion Projection Room* (Mira Sen, 5 apps)
  - **Case 02**: *The Night Ferry* (Dr. Aris Thorne, 7 apps including Mail & Maps)
  - **Case 03**: *Signal at Blackwood Station* (Sora Takahashi, 9 apps including Voice Memos & Files)
  - **Case 04**: *The Glasshouse Ledger* (Noor Haddad, 8 apps)
  - **Case 05**: *The Quarry Tape* (Elias Brandt, 9 apps)
- **Realistic phone UI**: Hardware chassis, side buttons, dynamic pill status bar, dusk wallpaper (`public/images/wallpaper.jpg`), squircle app icons (`public/icons/`), and a translucent dock.
- **No in-app spoilers**: No "Clue recorded" banners or icon badges. Pinned items show a checkmark + "Pinned" label so discovery is never indicated by color alone. Hints are on demand via `HintWidget`.
- **Website dashboard & stats**: The case switcher is a rail beside the pinboard (`Case 01`–`Case 05`), and the live stats bar shows `Case Time`, `Key Clues`, `Apps`, `Total`, `Solved`, `Restart Case`, and `Reset All`.

## Recent Update (Dec 21, 2026)
- **PNG backdrop**: Added `public/images/desk-backdrop.png` (generated desk-at-night illustration) and converted the corkboard to `public/images/corkboard.png`. Both are used by the site and pinboard instead of the SVG files (the orphaned SVG files were removed).
- **Ambient environment**: `.game-backdrop` uses fixed animated layers: slow camera drift on the PNG, a gentle lamp-level flicker, and drifting dust motes. All motion is disabled by `prefers-reduced-motion: reduce`.
- **Ambient music**: `src/lib/soundEffects.ts` plays the local loop `public/audio/ambient-noir.mp3` through an `HTMLAudioElement` with fade in/out, starting on the first user gesture. Music and effects have independent on/off toggles and volume sliders in Settings (defaults: music 0.35, effects 0.8); a master All Sounds switch lives in Settings and beside Main Menu in the game header. Legacy `soundEnabled` saves migrate to both toggles. Added `playPinSound` for pinning a clue and a global click listener that plays a soft tap for buttons, sliders, and clickable clue cards.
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

## Site Chrome Restyle (Dec 21, 2026)
- Restyled the outer site chrome to match the warm desk PNG backdrop: header, case tabs, sound button, tool bar, stats, pinboard top bar, story/review cards, choice buttons, and hint dock now use warm dark translucent panels, brass-toned borders, serif titles/values, and softer shapes. The phone screen stays paper-white and unchanged.
- Removed the Review & Submit buttons from inside the phone (home screen dock and in-app nav bar). The phone nav bar now only has Home.
- Removed Review & Submit from the top command bar and added a site-level review panel below the desk workspace (`desk-review-bar`). It shows the current unlock status and the Review & Submit button. On mobile it stacks with a full-width button.

## Game Home & Chain Rule (Dec 21, 2026)
- Added a landing homepage (`src/components/GameHome.tsx`) shown before the game: title, Start/Continue Game, How to Play panel, and Settings panel (sound toggle, reset all progress). `page.tsx` holds a `screen` state (`home` / `game`); the game header has a Main Menu button to return to it.
- **Chain rule**: `isReviewReadyForLevel` in `src/lib/gameState.ts` now requires all key clues to be connected into one unbroken chain (any order). It builds a graph of connections between key clues and checks that every key clue is reachable from the first one. Two separate pairs no longer unlock review. Pinboard and review bar text updated to explain the chain rule.

## Site Overhaul (Dec 22, 2026)
- **New case count**: Added Cases 04 and 05 with full briefings, apps, clue catalogs, hints, review summaries, and balanced endings. `LevelNumber` is now `1 | 2 | 3 | 4 | 5`; `LEVEL_NUMBERS` is exported from `levelsData.ts`; saved-state loading and initial state include levels 4 and 5.
- **Home page rebuild**: `GameHome.tsx` now has a hero, progress stats, a five-case docket (each row opens that case), a detailed five-step How to Play guide with tool cards, chain-rule examples, tips, and controls, plus a Settings panel.
- **Game chrome rebuild**: Navy/blue-black panels with muted blue primary buttons and brass accents. The header keeps only Main Menu and Sound; the case tabs moved to a vertical `case-rail` beside the pinboard (horizontal strip on narrower screens). Review & Submit stays below the desk.
- **Phone**: Screen is now 830px tall on desktop with a 410px-wide chassis; mobile keeps a tall fluid layout without fixed-height clipping.
- **Apps**: Calendar now has a full Monday-first month grid with adjacent-month dates, month navigation, a Today button, selected-day agenda, event dots, and an explicit empty-day message. Music now has a searchable multi-playlist offline library with horizontally scrollable playlist cards, album art, and plain track rows (no play buttons, because the recovered phone has no audio output). Mail and Files gained working search. All apps use refreshed headers, spacing, and controls.

## Audit Fixes (Dec 22, 2026)
- **Phone lock screen**: Every case now starts on a diegetic lock screen with a live clock, date, carrier, wallpaper case note, notification previews, and a 4-digit keypad. Passcodes come from the case briefing times: Case 01 `2114`, Case 02 `2205`, Case 03 `2245`, Case 04 `2010`, Case 05 `1700`. Wrong entries shake, play a deny tone, and reveal a hint after two failures. Unlock state and attempt count persist per case; legacy saves without lock data stay unlocked.
- **Red Board fixes**: Marker strings now sit behind pinned cards (`z-index` 1/2/3), anchor to DOM-measured push-pin centres (recomputed via `ResizeObserver`), use cubic bezier sag with `vector-effect="non-scaling-stroke"`, and expose a per-line × delete button in Red Marker mode. "Clear lines" remains for bulk reset.
- **Phone & apps**: Live clock advances one minute per 30s; Photos EXIF specs vary per `graphicKind`; Maps pin selection uses a transparent circle hit target with keyboard support; distinct `openedApps` tracking replaces the inflating `appsOpenedCount` counter; app rendering moved to `src/components/apps/appRegistry.tsx`.
- **Polish & cleanup**: Autosave is throttled to one write per 5-second bucket per case; added deny and page-turn synthesized sounds; added icon press and clue badge micro-interactions; removed orphaned `corkboard.svg` and `desk-backdrop.svg`; left hidden `.freebuff/project-id` environment config untouched.

## Plan A — Noir Case Desk Overhaul (Dec 22, 2026)
- **Palette & shell**: Overrode root tokens in `src/app/noir.css` (imported after `globals.css` in `layout.tsx`) to charcoal desk, aged cream paper, muted brass, oxblood marker, and muted blue `#29527a` inside the phone. `.game-backdrop` now uses `public/images/desk-backdrop-noir.jpg`; phone lock/home screens use `public/images/wallpaper-noir.jpg`.
- **Original local artwork**: 14 photo JPEGs in `public/images/photos/` (one per `PhotoEntry`, wired via new required `PhotoEntry.image`), 15 playlist cover JPEGs in `public/images/music/` (`lN-main`, `lN-list-2`, `lN-list-3`; wired via `Playlist.cover` and `LevelConfig.music.cover`), plus the noir desk backdrop and phone wallpaper. Photos and covers are original local raster images generated with an image model, then cropped, graded, and (for covers) typographically composed locally; the backdrop and wallpaper are local SVG/Pillow renders. No runtime external assets. Generator scripts live in `/tmp/opencode/artgen2/` and `/tmp/opencode/artgen/`.
- **Ambient audio**: Replaced the Web Audio oscillator pad with `public/audio/ambient-noir.mp3`, a 64-second seamless noir loop (rain, warm minor pads, felt piano, upright bass, vinyl crackle) composed locally with NumPy synthesis. `soundEffects.ts` plays it through an HTMLAudioElement with fade in/out; UI sound effects remain Web Audio synthesised.
- **Sound settings & tap feedback**: Settings now has an All Sounds master switch, Music on/off + volume slider (default 0.35, mapped to a quiet ambient bed at 0.65 max media volume), Sound Effects on/off + volume slider (default 0.8), and Reset All Progress (which preserves sound preferences). The game header keeps a single Sound On/Off master switch beside Main Menu. A global capture-phase click listener plays a soft tap sound for every enabled button, range slider, and clickable clue card; pin, unlock, deny, and page-turn sounds use the effects volume. All preferences persist in `localStorage` and legacy `soundEnabled` saves migrate cleanly.
- **In-phone immersion cleanup**: Removed non-diegetic labels inside the phone — the home-screen `Case file` / `Status` widget cards, the `Recovered device` notes on lock/home, `Case note` label, `Recovered library` / `Recovered map pins` labels, and read-only footer notes in Messages, Photos, Music, Mail, Voice Memos, and Files.
- **Lock screen**: `LockNotification` now has `id`, `kind`, `app`, `time`, `title`, `detail`, optional `meta`; all five cases have 4 realistic notifications. `PhoneShell` renders a notification-center stack with app icons, timestamps, wallpaper case note, and live clock.
- **App UIs**:
  - `PhotosApp`: camera-roll grid grouped by day, dark full viewer, prev/next navigation, filmstrip, per-photo EXIF panel (camera, lens, aperture, ISO, dimensions, taken), explicit pin action.
  - `MusicApp`: cover-art library shelf, selected-playlist hero, playlist switcher, searchable track rows, no playback controls; inline SVG cover fallback.
  - `MapsApp`: richer SVG street/river/park/label map with accessible pin hit targets, selected-place detail card, saved places list.
  - `VoiceMemosApp`: mini waveform rows, waveform detail view, transcript segments.
  - Messages, Notes, Mail, Calendar, and Files were restyled via the noir CSS layer (avatars, paper sheets, calendar cards, document badges) while keeping their existing read-only and pin behavior.
- **Site, briefing, review, ending**: `GameHome` is now a case-intake desk (dossier docket, stamps, stats ledger, field manual); `NewspaperIntro` is a richer clipping with masthead, intake record, and sealed-evidence stamp; `ReviewScreen` is a cream paper case file with exhibits, evidence-chain card, neutral decision cards; `EndingScreen` is an epilogue letter with decision recap, stats strip, and neutral note. `reviewSummary` remains static/neutral and the chain-rule review gate is unchanged.
- **Accessibility/responsive**: new components use semantic buttons, 44px targets, `:focus-visible` outlines, text+checkmark pinned states, and reduced-motion-safe styling; `noir.css` includes responsive breakpoints at 1080/940/760/640/520px.

## Checks & Verification
Verified with `npx tsc --noEmit`, `npm run lint`, and `npm run build` (all passed). Static export was generated in `out/`.

Plan A runtime checks (headless Firefox via WebDriver BiDi against the static export):
- All five cases unlock with passcodes `2114`, `2205`, `2245`, `2010`, `1700`.
- All apps open in every case with zero console errors; all 14 photos and 15 music covers load (`naturalWidth > 0`), photo viewer/filmstrip/nav render.
- Review gate verified: partial chain disables Review & Submit; complete chain enables it; review and ending screens render; ending choice persists.
- Visual screenshots checked: desktop homepage, Case 01/02 briefings, lock screens, phone home, Photos list/viewer, Music, Maps, Mail, Voice Memos, Files, review, ending, and mobile (390px) home/phone with no horizontal overflow.

Sound settings checks (headless Firefox via WebDriver BiDi against the dev server):
- Settings panel shows All Sounds, Music, Sound effects toggles and two volume sliders; defaults are music 35% and effects 80%; toggling either updates `localStorage` and the master switch label; master toggle re-enables both; sliders persist (55% / 40%); settings panel has no horizontal overflow at 390px.
- Game header shows `Main Menu` and the single `Sound On/Off` master switch; toggling it persists both toggles and flips its `aria-pressed`/label.
- Audio probe (preloaded patch on `AudioContext`/`HTMLMediaElement.play`): a click creates tap sources; ambient volume scales as `musicVolume × 0.65` (e.g. 0.55 → 0.358); the ambient audio element is created with `loop: true` and `/audio/ambient-noir.mp3`. Headless Firefox rejects real playback because synthetic events are not trusted user activation, so playback was verified by code and element state only.
- Photo alt text updated to describe the regenerated photographic scenes (replacing the old SVG-illustration descriptions).

## Remaining / Manual Testing
- Headless Firefox screenshots checked: home page (desktop and 390px mobile), top of How to Play, Case 01/02 newspaper briefings, game workspace with a seeded three-clue chain and enabled Review & Submit, Photos (list/viewer), Music library, Maps, Mail, Voice Memos, Files, review screen, ending screen, and mobile workspace/phone.
- Not yet manually checked: the lower half of the How to Play guide, every individual photo/cover image for subjective art quality, full playthroughs of Cases 04–05, and audio output by ear (ambient music + FX).
