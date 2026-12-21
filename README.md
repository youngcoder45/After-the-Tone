# After the Tone

A short, self-contained browser mystery game (5-10 minutes). You find photographer Mira Sen's unlocked phone on an empty evening train and explore its apps to understand why she disappeared from contact before deciding how to respond to her friend Aarav.

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To create a static production build:

```bash
npm run build
```

## Controls

- **Mouse / Touch**: Click or tap app tiles, list entries, and navigation buttons (`Home`, `Back`, `Review what you found`, `Restart case`).
- **Keyboard**: Use `Tab` / `Shift+Tab` to move between interactive elements and `Enter` or `Space` to activate buttons.

## Story Scope

- **Phone apps**: Messages, Notes, Photos, Calendar, and Music.
- **Clue progression**: Discover the three required clues (Aarav's messages, Mira's fallback note, and the projection room negatives photo) in any order to unlock the case review.
- **Endings**: Two complete endings based on whether you share Mira's location and plan in full or send only a limited reassurance.

## Limitations

- Single-session client-side app with no backend or accounts.
- Progress is saved in browser `localStorage`; if browser storage is disabled, refreshing the page restarts the case.
- The Music app displays an offline tracklist only and does not play audio.

## Asset Credits

- All UI icons and photo illustrations are original inline SVGs created for this project.
- Typography uses system sans-serif and serif font stacks with no external font downloads.
