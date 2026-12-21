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

- **Home Page**: Hero, progress stats, a case docket that opens any case, a detailed How to Play guide, and Settings (sound and reset).
- **Case Rail & Stats**: The case rail sits beside the pinboard. The stats bar tracks `Case Time`, `Key Clues`, `Apps`, `Total`, `Solved`, plus `Restart Case` and `Reset All` in `localStorage`.
- **Hints**: Available on demand from the **Hints** button at the bottom-right of the screen.

## Controls

- **Mouse / Touch**: Tap app icons, threads, notes, emails, files, calendar days, playlist cards, and navigation controls (`Home`, `Back`). On the desk, drag pinned cards with the Cursor tool.
- **Keyboard**: `Tab` / `Shift+Tab` to focus controls, `Enter` or `Space` to activate, `Escape` to close the Hints popover.
- **Replay**: Use the case rail beside the pinboard or return to Main Menu and choose a case from the docket.

## Asset Credits

- Smartphone wallpaper (`public/images/wallpaper.jpg`) and squircle app icons (`notes.jpg`, `photos.jpg`, `calendar.jpg`, `maps.jpg`, `voicememos.jpg`) generated locally for this project.
- Remaining app icons (`messages.svg`, `mail.svg`, `music.svg`, `files.svg`) and all in-app photo illustrations are original local SVGs.
