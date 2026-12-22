# After the Tone

A 5-case browser mystery game. Explore recovered phones belonging to people who disappeared from contact, uncover the evidence across their apps, and decide how to respond.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a static production build:

```bash
npm run build
```

## Cases & Progression

1. **Case 01 — The Orion Projection Room** (Mira Sen): 5 apps (`Messages`, `Notes`, `Photos`, `Calendar`, `Music`).
2. **Case 02 — The Night Ferry** (Dr. Aris Thorne): 7 apps (adds `Mail` and `Maps`).
3. **Case 03 — Signal at Blackwood Station** (Sora Takahashi): 9 apps (adds `Voice Memos` and `Files`).
4. **Case 04 — The Glasshouse Ledger** (Noor Haddad): 8 apps (`Messages`, `Notes`, `Photos`, `Calendar`, `Music`, `Mail`, `Maps`, `Files`).
5. **Case 05 — The Quarry Tape** (Elias Brandt): 9 apps.

- **Home Page**: Hero, progress stats, a case docket that opens any case, a detailed How to Play guide, and Settings (All Sounds master switch, Music on/off + volume, Sound Effects on/off + volume, and Reset All Progress).
- **Case Rail & Stats**: The case rail sits beside the pinboard. The stats bar tracks `Case Time`, `Key Clues`, `Apps`, `Total`, `Solved`, plus `Restart Case` and `Reset All` in `localStorage`.
- **Hints**: Available on demand from the **Hints** button at the bottom-right of the screen.

## Controls

- **Mouse / Touch**: Unlock the phone with its passcode, then tap app icons, threads, notes, emails, files, calendar days, playlist cards, and navigation controls (`Home`, `Back`). On the desk, drag pinned cards with the Cursor tool; in Red Marker mode, tap × on a line to remove a single connection.
- **Keyboard**: `Tab` / `Shift+Tab` to focus controls, `Enter` or `Space` to activate, `Escape` to close the Hints popover.
- **Replay**: Use the case rail beside the pinboard or return to Main Menu and choose a case from the docket.

## Lock Screen Passcodes

Each case phone starts locked. The four-digit passcode is drawn from the case briefing; a wallpaper note and notification previews are visible on the lock screen, and a fuller hint appears after two incorrect attempts.

- Case 01: `2114` (21:14 local train)
- Case 02: `2205` (last North Spit ferry)
- Case 03: `2245` (Blackwood power drop)
- Case 04: `2010` (phone found at the east gate)
- Case 05: `1700` (quarry permit blasting cutoff)

## Design & Artwork

- **Noir Case Desk** visual direction: charcoal desk backdrop, aged cream paper, muted brass accents, oxblood red marker, and a muted blue `#29527a` accent inside the phone.
- **Photos** use 14 original locally generated scene images (`public/images/photos/`), one per photo entry, displayed in a camera-roll grid with a dark viewer, filmstrip, and per-photo EXIF details.
- **Music** uses 15 original locally generated playlist covers (`public/images/music/`), one main cover and two secondary covers per case, displayed in a cover-art library and album hero with no playback controls.
- **Backgrounds**: `public/images/desk-backdrop-noir.jpg` (desk) and `public/images/wallpaper-noir.jpg` (phone lock/home screen).
- **Ambient audio**: `public/audio/ambient-noir.mp3` is a 64-second seamless noir bed (rain, warm minor pads, felt piano, upright bass, vinyl crackle) composed locally. It plays through an `HTMLAudioElement` with fade in/out, has its own Music toggle and volume slider (default music volume 0.35, scaled to a quiet ambient bed), and a matching Sound Effects toggle and volume slider (default 0.8). UI taps, pins, unlock, deny, and page-turn effects remain Web Audio API synthesised; every button, slider, and clickable clue card gives a soft tap click when effects are enabled. A single All Sounds switch sits in Settings and beside Main Menu in the game header, and all settings persist in `localStorage` (legacy `soundEnabled` saves migrate to both toggles).
- **Review & Ending**: cream paper case-file dossier with exhibit list, evidence-chain card, neutral decision cards, and an epilogue letter with stats.

## Asset Credits

- Photography artwork (`public/images/photos/*.jpg`) and playlist covers (`public/images/music/*.jpg`) are original local raster images generated for this project with an image model and then cropped, colour-graded, and typographically composed locally with Pillow. Reproducible scripts live outside the repo in `/tmp/opencode/artgen2/`.
- The noir desk backdrop (`public/images/desk-backdrop-noir.jpg`) and phone wallpaper (`public/images/wallpaper-noir.jpg`) were generated locally with Pillow + SVG rasterization (scripts in `/tmp/opencode/artgen/`).
- The ambient music loop (`public/audio/ambient-noir.mp3`) was composed and synthesised locally with NumPy and encoded with FFmpeg (script in `/tmp/opencode/artgen2/gen_audio.py`).
- No external images, fonts, audio files, or network services are used at runtime.
- App icons and legacy assets (`public/icons/*`, `public/images/corkboard.png`, `public/images/wallpaper.jpg`, `public/images/desk-backdrop.png`) are original local files. Any remaining inline illustrations are original local SVGs.
