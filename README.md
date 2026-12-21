# After the Tone

A 3-level browser mystery game. Explore recovered phones belonging to people who disappeared from contact, uncover the evidence across their apps, and decide how to respond.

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

- **Stats Bar**: Tracks `Case Time`, `Total Played`, `Evidence`, `Apps Opened`, and `Cases Solved` in `localStorage`.
- **Hints**: Available on demand from the **Hints** button at the bottom-right of the screen.

## Controls

- **Mouse / Touch**: Tap app icons, threads, notes, emails, files, and navigation controls (`Home`, `Back`, `Review what you found`).
- **Keyboard**: `Tab` / `Shift+Tab` to focus controls, `Enter` or `Space` to activate, `Escape` to close the Hints popover.

## Asset Credits

- Smartphone wallpaper (`public/images/wallpaper.jpg`) and squircle app icons (`notes.jpg`, `photos.jpg`, `calendar.jpg`, `maps.jpg`, `voicememos.jpg`) generated locally for this project.
- Remaining app icons (`messages.svg`, `mail.svg`, `music.svg`, `files.svg`) and all in-app photo illustrations are original local SVGs.
