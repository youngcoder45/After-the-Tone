import { CASE_04, CASE_05 } from "@/data/extraLevelsData";

export type AppId =
  | "home"
  | "messages"
  | "notes"
  | "photos"
  | "calendar"
  | "music"
  | "mail"
  | "maps"
  | "voicememos"
  | "files";

export type LevelNumber = 1 | 2 | 3 | 4 | 5;

export const LEVEL_NUMBERS: LevelNumber[] = [1, 2, 3, 4, 5];

export type ToolMode = "cursor" | "highlighter" | "marker";

export interface NewspaperArticle {
  paperName: string;
  dateLine: string;
  headline: string;
  subheadline: string;
  byline: string;
  columns: string[];
  policeNote: string;
}

export interface PinCardTemplate {
  id: string;
  title: string;
  source: string;
  snippet: string;
  kind: "index" | "sticky" | "polaroid" | "clipping";
  defaultX: number; // percentage 10-70
  defaultY: number; // percentage 10-75
  isRequired: boolean;
}

export interface MessageEntry {
  id: string;
  sender: string;
  time: string;
  text: string;
  isOwner?: boolean;
}

export interface MessageThread {
  id: string;
  contact: string;
  role?: string;
  unread?: boolean;
  evidenceId?: string;
  messages: MessageEntry[];
}

export interface NoteEntry {
  id: string;
  title: string;
  updatedAt: string;
  body: string[];
  evidenceId?: string;
}

export interface PhotoEntry {
  id: string;
  title: string;
  takenAt: string;
  caption: string;
  altText: string;
  image: string;
  graphicKind:
    | "train-window"
    | "blue-box"
    | "harbor-fog"
    | "cargo-seal"
    | "ferry-board"
    | "relay-cabinet"
    | "blackwood-platform"
    | "studio-mic"
    | "brass-tag"
    | "greenhouse-floor"
    | "quarry-panel"
    | "wall-crack"
    | "flight-case";
  evidenceId?: string;
}

export interface CalendarEvent {
  id: string;
  dateLabel: string;
  timeRange: string;
  title: string;
  location: string;
  note: string;
  evidenceId?: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

export interface Playlist {
  id: string;
  title: string;
  subtitle: string;
  cover?: string;
  tracks: PlaylistTrack[];
}

export interface MailEntry {
  id: string;
  from: string;
  subject: string;
  time: string;
  preview: string;
  body: string[];
  evidenceId?: string;
}

export interface MapPin {
  id: string;
  name: string;
  coordinates: string;
  category: string;
  note: string;
  evidenceId?: string;
}

export interface VoiceMemoEntry {
  id: string;
  title: string;
  recordedAt: string;
  duration: string;
  evidenceId?: string;
  segments: {
    timestamp: string;
    speaker: string;
    text: string;
  }[];
}

export interface FileEntry {
  id: string;
  filename: string;
  size: string;
  modifiedAt: string;
  summary: string;
  excerpt: string[];
  evidenceId?: string;
}

export interface ReviewFact {
  source: string;
  fact: string;
}

export interface LockNotification {
  id: string;
  kind: "message" | "mail" | "voicemail" | "calendar" | "reminder";
  app: "messages" | "mail" | "voicememos" | "calendar" | "reminders";
  time: string;
  title: string;
  detail: string;
  meta?: string;
}

export interface LockScreenConfig {
  passcode: string;
  hint: string;
  wallpaperClue: string;
  notifications: LockNotification[];
}

export interface EndingContent {
  id: "A" | "B";
  choiceLabel: string;
  heading: string;
  paragraphs: string[];
}

export interface LevelConfig {
  level: LevelNumber;
  caseCode: string;
  title: string;
  owner: string;
  ownerRole: string;
  statusTime: string;
  statusDate: string;
  carrierText: string;
  lockScreen: LockScreenConfig;
  newspaper: NewspaperArticle;
  apps: Exclude<AppId, "home">[];
  pinCatalog: PinCardTemplate[];
  requiredEvidenceIds: string[];
  hints: string[];
  messages: MessageThread[];
  notes: NoteEntry[];
  photos: PhotoEntry[];
  calendar: CalendarEvent[];
  music: {
    title: string;
    subtitle: string;
    cover?: string;
    tracks: PlaylistTrack[];
    playlists?: Playlist[];
  };
  mail?: MailEntry[];
  maps?: MapPin[];
  voicememos?: VoiceMemoEntry[];
  files?: FileEntry[];
  reviewSummary: ReviewFact[];
  reviewPrompt: string;
  endings: Record<"A" | "B", EndingContent>;
}

function truncateSnippet(text: string, max = 130): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

const EXTRA_CARD_POSITIONS = [
  { x: 32, y: 36 },
  { x: 60, y: 38 },
  { x: 8, y: 68 },
  { x: 36, y: 70 },
  { x: 58, y: 68 },
  { x: 18, y: 38 },
  { x: 44, y: 34 },
  { x: 60, y: 8 },
  { x: 8, y: 38 },
];

// Every item in every app can be pinned with the Highlighter. Catalog entries
// from the level data keep their hand-written text; all other items get a card
// generated from their own content.
export function getClueCatalog(levelConfig: LevelConfig): PinCardTemplate[] {
  const cards: PinCardTemplate[] = [...levelConfig.pinCatalog];
  const seen = new Set(cards.map((card) => card.id));
  let extraIndex = 0;

  const addCard = (
    card: Omit<PinCardTemplate, "defaultX" | "defaultY" | "isRequired">
  ) => {
    if (seen.has(card.id)) return;
    const pos = EXTRA_CARD_POSITIONS[extraIndex % EXTRA_CARD_POSITIONS.length];
    extraIndex += 1;
    seen.add(card.id);
    cards.push({
      ...card,
      defaultX: pos.x,
      defaultY: pos.y,
      isRequired: false,
    });
  };

  levelConfig.messages.forEach((thread) => {
    const last = thread.messages[thread.messages.length - 1];
    addCard({
      id: thread.evidenceId ?? thread.id,
      title: `${thread.contact} thread`,
      source: "Messages",
      snippet: truncateSnippet(last?.text ?? ""),
      kind: "index",
    });
  });

  levelConfig.notes.forEach((note) => {
    addCard({
      id: note.evidenceId ?? note.id,
      title: note.title,
      source: "Notes",
      snippet: truncateSnippet(note.body[0] ?? ""),
      kind: "sticky",
    });
  });

  levelConfig.photos.forEach((photo) => {
    addCard({
      id: photo.evidenceId ?? photo.id,
      title: photo.title,
      source: "Photos",
      snippet: truncateSnippet(photo.caption),
      kind: "polaroid",
    });
  });

  levelConfig.calendar.forEach((event) => {
    addCard({
      id: event.evidenceId ?? event.id,
      title: event.title,
      source: "Calendar",
      snippet: truncateSnippet(`${event.timeRange} · ${event.note}`),
      kind: "clipping",
    });
  });

  (levelConfig.mail ?? []).forEach((mail) => {
    addCard({
      id: mail.evidenceId ?? mail.id,
      title: mail.subject,
      source: "Mail",
      snippet: truncateSnippet(mail.preview),
      kind: "clipping",
    });
  });

  (levelConfig.maps ?? []).forEach((pin) => {
    addCard({
      id: pin.evidenceId ?? pin.id,
      title: pin.name,
      source: "Maps",
      snippet: truncateSnippet(pin.note),
      kind: "index",
    });
  });

  (levelConfig.voicememos ?? []).forEach((memo) => {
    addCard({
      id: memo.evidenceId ?? memo.id,
      title: memo.title,
      source: "Voice Memos",
      snippet: truncateSnippet(memo.segments[0]?.text ?? ""),
      kind: "clipping",
    });
  });

  (levelConfig.files ?? []).forEach((file) => {
    addCard({
      id: file.evidenceId ?? file.id,
      title: file.filename,
      source: "Files",
      snippet: truncateSnippet(file.summary),
      kind: "index",
    });
  });

  return cards;
}

export const APP_META: Record<
  Exclude<AppId, "home">,
  { label: string; iconPath: string }
> = {
  messages: { label: "Messages", iconPath: "/icons/messages.svg" },
  notes: { label: "Notes", iconPath: "/icons/notes.jpg" },
  photos: { label: "Photos", iconPath: "/icons/photos.jpg" },
  calendar: { label: "Calendar", iconPath: "/icons/calendar.jpg" },
  music: { label: "Music", iconPath: "/icons/music.svg" },
  mail: { label: "Mail", iconPath: "/icons/mail.svg" },
  maps: { label: "Maps", iconPath: "/icons/maps.jpg" },
  voicememos: { label: "Voice Memos", iconPath: "/icons/voicememos.jpg" },
  files: { label: "Files", iconPath: "/icons/files.svg" },
};

export const LEVELS: Record<LevelNumber, LevelConfig> = {
  1: {
    level: 1,
    caseCode: "Case 01",
    title: "The Orion Projection Room",
    owner: "Mira Sen",
    ownerRole: "Independent Photographer",
    statusTime: "21:42",
    statusDate: "Thursday, Oct 17",
    carrierText: "No Service",
    lockScreen: {
      passcode: "2114",
      hint: "Four digits. Mira boarded the 21:14 local train.",
      wallpaperClue: "Carriage tag tucked behind the case: 21:14 local · Car 3",
      notifications: [
        {
          id: "l1-n1",
          kind: "message",
          app: "messages",
          time: "21:36",
          title: "Aarav",
          detail: "I'm outside. Your phone is going straight to voicemail. Where are you?",
        },
        {
          id: "l1-n2",
          kind: "reminder",
          app: "reminders",
          time: "21:14",
          title: "Train ticket",
          detail: "One-way local · departs 21:14 · carriage 3",
          meta: "Reminders",
        },
        {
          id: "l1-n3",
          kind: "calendar",
          app: "calendar",
          time: "21:00",
          title: "Orion 21:00 Slot",
          detail: "Retrieve archival box before Friday demolition crew arrives.",
          meta: "Calendar · Orion Cinema",
        },
        {
          id: "l1-n4",
          kind: "mail",
          app: "mail",
          time: "20:48",
          title: "Orion Cinema",
          detail: "Site clears Friday 07:00. Archive access ends tonight.",
          meta: "Mail",
        },
      ],
    },
    newspaper: {
      paperName: "THE EVENING CHRONICLE",
      dateLine: "VOL. XCIV · NO. 281 · THURSDAY NIGHT EDITION",
      headline:
        "ORION CINEMA SET FOR FRIDAY DEMOLITION; PHOTOGRAPHER UNREACHABLE",
      subheadline:
        "Unlocked mobile phone recovered from 21:14 commuter train carriage",
      byline: "By Staff Metro Desk",
      columns: [
        "City contractors posted a final demolition notice outside the historic Orion Community Cinema earlier today, clearing the site for Friday morning. Independent photographer Mira Sen had been documenting the building's interior archive ahead of the closure.",
        "At 21:35, transit staff recovered an unlocked smartphone left on an empty carriage seat of the 21:14 local train. With friends unable to reach Ms. Sen by phone, police have logged the device for immediate inspection.",
      ],
      policeNote:
        "ASSIGNMENT: Analyze Mira Sen's recovered phone. Switch to the Highlighter tool to mark key evidence and pin it to your board, connect related clues with the Red Marker, then submit your review.",
    },
    apps: ["messages", "notes", "photos", "calendar", "music"],
    pinCatalog: [
      {
        id: "l1-messages",
        title: "Aarav Thread",
        source: "Messages",
        snippet:
          "Demolition Friday. Mira went to the Orion projection room for the blue box and asked Aarav not to tell anyone.",
        kind: "index",
        defaultX: 10,
        defaultY: 12,
        isRequired: true,
      },
      {
        id: "l1-notes",
        title: "If the room is open",
        source: "Notes",
        snippet:
          "Leave the phone on the train and meet Leela at the café. Don't send the negatives until I know who entered.",
        kind: "sticky",
        defaultX: 52,
        defaultY: 18,
        isRequired: true,
      },
      {
        id: "l1-photos",
        title: "Negatives — Projection Room",
        source: "Photos",
        snippet:
          "Blue archival box stored on the upper shelf by the spare projector.",
        kind: "polaroid",
        defaultX: 24,
        defaultY: 54,
        isRequired: true,
      },
      {
        id: "l1-calendar",
        title: "Orion 21:00 Slot",
        source: "Calendar",
        snippet:
          "21:00 - 21:45: Retrieve archival box before Friday demolition crew arrives.",
        kind: "clipping",
        defaultX: 58,
        defaultY: 60,
        isRequired: false,
      },
    ],
    requiredEvidenceIds: ["l1-messages", "l1-notes", "l1-photos"],
    hints: [
      "Select the Highlighter tool in the top bar, then open Messages -> Aarav and click the conversation to pin it.",
      "With the Highlighter active, open Notes -> 'If the room is open' and click the note to pin Mira's fallback plan.",
      "Open Photos -> 'Negatives — Projection Room' and click the photo with the Highlighter tool to pin it to your board.",
    ],
    messages: [
      {
        id: "aarav",
        contact: "Aarav",
        role: "Friend",
        unread: true,
        evidenceId: "l1-messages",
        messages: [
          {
            id: "m1",
            sender: "Aarav",
            time: "18:14",
            text: "They put the demolition notice up this morning. Friday. I thought we had another week.",
          },
          {
            id: "m2",
            sender: "Mira",
            time: "18:22",
            isOwner: true,
            text: "The photographs should still be in the projection room. I'm going tonight.",
          },
          {
            id: "m3",
            sender: "Aarav",
            time: "18:29",
            text: "I can meet you at the Orion after nine. Don't go in alone.",
          },
          {
            id: "m4",
            sender: "Mira",
            time: "18:41",
            isOwner: true,
            text: "If I find the blue box, I'll take it somewhere safe. Please don't tell anyone yet.",
          },
          {
            id: "m5",
            sender: "Aarav",
            time: "21:36",
            text: "I'm outside. Your phone is going straight to voicemail. Where are you?",
          },
        ],
      },
    ],
    notes: [
      {
        id: "note-backup",
        title: "If the room is open",
        updatedAt: "Today, 20:55",
        evidenceId: "l1-notes",
        body: [
          "If the room has already been opened, leave the phone on the train and meet Leela at the café. Don't send the negatives until I know who entered.",
          "Do not call Aarav from this number.",
        ],
      },
      {
        id: "note-darkroom",
        title: "Film & sleeve inventory",
        updatedAt: "Tuesday, 14:10",
        body: [
          "35mm sleeves (archival, 24 sheets)",
          "Blue storage box labeled for projection room shelf",
          "Check contact sheets from 1998 Orion reel cabinet before Friday.",
        ],
      },
    ],
    photos: [
      {
        id: "photo-train",
        image: "/images/photos/photo-train.jpg",
        title: "Last train window",
        takenAt: "Today, 21:18",
        caption: "21:14 local, empty carriage past Central.",
        altText:
          "Photograph of an empty late-night commuter train carriage, looking down the aisle past rain-streaked windows toward the dark end of the car.",
        graphicKind: "train-window",
      },
      {
        id: "photo-box",
        image: "/images/photos/photo-box.jpg",
        title: "Negatives — Projection Room",
        takenAt: "Tuesday, 17:40",
        caption: "Shelf by the spare projector, upper cabinet.",
        altText:
          "Photograph of a dim cinema projection room with a large glowing blank screen and a pool of light on the floor.",
        graphicKind: "blue-box",
        evidenceId: "l1-photos",
      },
    ],
    calendar: [
      {
        id: "cal-orion",
        dateLabel: "Thursday, Oct 17",
        timeRange: "21:00 - 21:45",
        title: "Orion Cinema, Projection Room",
        location: "Orion Community Cinema, Market Lane",
        note: "Retrieve archival box before Friday demolition crew arrives. Meet Aarav after 21:00.",
        evidenceId: "l1-calendar",
      },
    ],
    music: {
      title: "Late Train / Darkroom",
      cover: "/images/music/l1-main.jpg",
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "t1", title: "Platform Four Rain", artist: "Nadia K.", duration: "3:42" },
        { id: "t2", title: "Sodium Lamp Study", artist: "T. Varma", duration: "4:15" },
        { id: "t3", title: "Silver Halide", artist: "K. Okafor", duration: "2:58" },
        { id: "t4", title: "Last Reel Home", artist: "Nadia K.", duration: "4:04" },
      ],
      playlists: [
        {
          id: "l1-list-2",
          cover: "/images/music/l1-list-2.jpg",
          title: "Darkroom Radio",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l1b1", title: "Fixer Bath", artist: "T. Varma", duration: "3:24" },
            { id: "l1b2", title: "Contact Sheet", artist: "K. Okafor", duration: "4:01" },
            { id: "l1b3", title: "Red Light Door", artist: "Nadia K.", duration: "3:16" },
            { id: "l1b4", title: "Hang to Dry", artist: "T. Varma", duration: "2:49" },
          ],
        },
        {
          id: "l1-list-3",
          cover: "/images/music/l1-list-3.jpg",
          title: "After the Last Stop",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l1c1", title: "Empty Carriage", artist: "K. Okafor", duration: "3:37" },
            { id: "l1c2", title: "Market Lane", artist: "Nadia K.", duration: "4:22" },
            { id: "l1c3", title: "Tunnel Lights", artist: "T. Varma", duration: "3:05" },
            { id: "l1c4", title: "Voicemail Greeting", artist: "K. Okafor", duration: "2:41" },
          ],
        },
      ],
    },
    reviewSummary: [
      {
        source: "Messages with Aarav",
        fact: "A demolition notice was posted for the Orion cinema on Friday. Mira planned to retrieve photographs from the projection room tonight and asked Aarav not to tell anyone yet. Aarav is waiting outside while her phone goes to voicemail.",
      },
      {
        source: "Photo: Negatives — Projection Room",
        fact: "Mira documented a blue archival box labeled 'Negatives — Projection Room' stored on a shelf inside the cinema.",
      },
      {
        source: "Note: If the room is open",
        fact: "Mira wrote that if the projection room had already been opened, she would leave her phone on the train, meet Leela at the café, and hold off on sending the negatives until she knew who entered.",
      },
    ],
    reviewPrompt: "Aarav is still waiting for a reply. What do you send?",
    endings: {
      A: {
        id: "A",
        choiceLabel: "Tell Aarav the location and what Mira planned.",
        heading: "A message sent in full",
        paragraphs: [
          "You reply to Aarav with everything from the note: that Mira left her phone on the train, went to meet Leela at the café, and was trying to keep the negatives from the Orion projection room quiet until she knew who had entered.",
          "Aarav reaches the café twenty minutes later and finds Mira and Leela at a corner table. Mira is safe, and the blue box is beside her under her coat.",
          "Before Aarav arrived, however, he had forwarded your message to a local preservation group to ask for help. By midnight, people outside the cinema know the negatives exist and are asking for them before Mira has verified who opened the room.",
          "Mira is relieved to see Aarav, yet clearly upset that her request for discretion was set aside.",
        ],
      },
      B: {
        id: "B",
        choiceLabel: "Respect Mira's request and send Aarav only a limited reassurance.",
        heading: "After the tone",
        paragraphs: [
          "You reply to Aarav briefly: you found Mira's phone on the train, she left a note indicating she has a plan, and she asked that nothing be shared yet.",
          "Aarav stays outside the Orion for another half hour, frustrated by the lack of detail, before heading home. You leave the phone with the station lost-property desk before the last stop.",
          "Late the following afternoon, Mira contacts Aarav from another number to confirm that both she and the negatives are safe.",
          "The demolition notice at the Orion remains unresolved, but Mira has kept control of the box and can decide when and how to make the photographs public.",
        ],
      },
    },
  },

  2: {
    level: 2,
    caseCode: "Case 02",
    title: "The Night Ferry",
    owner: "Dr. Aris Thorne",
    ownerRole: "Marine Archivist",
    statusTime: "22:18",
    statusDate: "Friday, Nov 08",
    carrierText: "HarborNet",
    lockScreen: {
      passcode: "2205",
      hint: "Four digits. The last North Spit ferry departs at 22:05.",
      wallpaperClue: "Tide card in the case pocket: LAST FERRY 22:05",
      notifications: [
        {
          id: "l2-n1",
          kind: "message",
          app: "messages",
          time: "22:16",
          title: "Port Dispatch",
          detail: "ALERT: Badge #AT-204 swiped at Drydock 3 Gate at 20:40.",
          meta: "Messages",
        },
        {
          id: "l2-n2",
          kind: "voicemail",
          app: "voicememos",
          time: "22:05",
          title: "Harbor Watch",
          detail: "0:12 · Last North Spit ferry has departed Terminal B.",
          meta: "Voice Memos",
        },
        {
          id: "l2-n3",
          kind: "mail",
          app: "mail",
          time: "21:52",
          title: "Director Halstead",
          detail: "Drydock 3 inspection moved to 06:00.",
          meta: "Mail",
        },
        {
          id: "l2-n4",
          kind: "reminder",
          app: "reminders",
          time: "21:40",
          title: "Harbor tide",
          detail: "Low tide 21:50 · Last ferry 22:05",
          meta: "Reminders",
        },
      ],
    },
    newspaper: {
      paperName: "SOUTH HARBOR GAZETTE",
      dateLine: "VOL. XLII · NO. 109 · LATE WATERFRONT EDITION",
      headline:
        "DRYDOCK 3 BREACH REPORTED; MARINE ARCHIVIST'S PHONE FOUND ON PIER",
      subheadline:
        "Port Security logs badge swipe at 20:40; Dr. Aris Thorne missing since last ferry",
      byline: "By Waterfront Bureau",
      columns: [
        "Harbor patrol officers discovered a ruggedized smartphone on a bench near Pier 7 shortly after the 22:05 North Spit ferry departed. The device belongs to Dr. Aris Thorne, a marine archivist leading an independent estuary sediment study.",
        "Port Dispatch flagged an anomalous security swipe from Dr. Thorne's badge at Drydock 3 earlier in the evening, prompting an urgent chain-of-custody inquiry. Investigators have turned the phone over to you.",
      ],
      policeNote:
        "ASSIGNMENT: Inspect all 7 apps on Dr. Thorne's phone. Use the Highlighter tool to pin the 4 key pieces of evidence to your board before deciding how to respond.",
    },
    apps: ["messages", "notes", "photos", "calendar", "music", "mail", "maps"],
    pinCatalog: [
      {
        id: "l2-messages",
        title: "Port Dispatch Alert",
        source: "Messages",
        snippet:
          "Badge #AT-204 swiped at Drydock 3 at 20:40, but Aris replied he was at Pier 7.",
        kind: "index",
        defaultX: 8,
        defaultY: 12,
        isRequired: true,
      },
      {
        id: "l2-mail",
        title: "Halstead Inspection Order",
        source: "Mail",
        snippet:
          "Inspection moved to 06:00. All sediment logs ordered sealed; no external lab release.",
        kind: "clipping",
        defaultX: 52,
        defaultY: 14,
        isRequired: true,
      },
      {
        id: "l2-photos",
        title: "Cargo Seal #409",
        source: "Photos",
        snippet:
          "Cut steel security seal photographed at Drydock 3 at 20:52.",
        kind: "polaroid",
        defaultX: 14,
        defaultY: 52,
        isRequired: true,
      },
      {
        id: "l2-notes",
        title: "Locker 14B Plan",
        source: "Notes",
        snippet:
          "Moved sediment logs to Pier 7 boathouse safe (Slip 4). Left phone to stop Wi-Fi tracking.",
        kind: "sticky",
        defaultX: 54,
        defaultY: 56,
        isRequired: true,
      },
      {
        id: "l2-maps",
        title: "Pier 7 Slip 4 Pin",
        source: "Maps",
        snippet: "Elena's boat moored at Slip 4 behind Pier 7 boathouse.",
        kind: "index",
        defaultX: 32,
        defaultY: 34,
        isRequired: false,
      },
    ],
    requiredEvidenceIds: ["l2-messages", "l2-notes", "l2-mail", "l2-photos"],
    hints: [
      "Use the Highlighter on Messages -> Port Dispatch to pin the cloned badge alert.",
      "Open Mail -> Director Halstead and highlight his 06:00 inspection email.",
      "Open Notes -> 'Locker 14B' and highlight it to pin where Aris hid the samples.",
      "Open Photos -> 'Cargo Seal #409 — Drydock 3' and highlight the cut seal photo.",
    ],
    messages: [
      {
        id: "elena",
        contact: "Elena Vance",
        role: "Harbor Conservation",
        messages: [
          {
            id: "l2m1",
            sender: "Elena",
            time: "19:40",
            text: "The independent lab can run the estuary cores at 08:00 tomorrow if they stay cold.",
          },
          {
            id: "l2m2",
            sender: "Aris",
            time: "19:46",
            isOwner: true,
            text: "Good. I'm pulling the sealed jars from Pier 7 before the shift change.",
          },
          {
            id: "l2m3",
            sender: "Elena",
            time: "21:55",
            text: "My boat is moored at Slip 4 behind the boathouse. Text me the slip confirmation when you're close.",
          },
        ],
      },
      {
        id: "dispatch",
        contact: "Port Dispatch",
        role: "Automated Security",
        unread: true,
        evidenceId: "l2-messages",
        messages: [
          {
            id: "l2d1",
            sender: "Port Dispatch",
            time: "20:41",
            text: "ALERT: Badge #AT-204 swiped at Drydock 3 Gate at 20:40. Confirm entry.",
          },
          {
            id: "l2d2",
            sender: "Aris",
            time: "20:44",
            isOwner: true,
            text: "That wasn't me. I am at Pier 7. Hold security—checking the gate log first.",
          },
          {
            id: "l2d3",
            sender: "Port Dispatch",
            time: "22:10",
            text: "Supervisor requested confirmation on Badge #AT-204 before 23:00 shift lock.",
          },
        ],
      },
    ],
    notes: [
      {
        id: "l2-note-locker",
        title: "Locker 14B",
        updatedAt: "Today, 21:30",
        evidenceId: "l2-notes",
        body: [
          "Moved the estuary sediment logs to the Pier 7 boathouse safe (Slip 4).",
          "If Port Security asks, I never opened Drydock 3. Someone cloned my badge.",
          "Leaving phone on the bench so the harbor Wi-Fi ping stops tracking me.",
        ],
      },
      {
        id: "l2-note-tide",
        title: "Tide & ferry window",
        updatedAt: "Today, 16:00",
        body: [
          "Low tide 21:50.",
          "Last North Spit ferry departs 22:05.",
          "Independent courier meets Elena at 07:30.",
        ],
      },
      {
        id: "l2-note-kit",
        title: "Field kit checklist",
        updatedAt: "Wednesday, 11:20",
        body: [
          "Salinity probe calibrated",
          "Waterproof sample labels",
          "Spare thermal cooler",
        ],
      },
    ],
    photos: [
      {
        id: "l2-photo-fog",
        image: "/images/photos/l2-photo-fog.jpg",
        title: "Pier 7 in fog",
        takenAt: "Today, 20:15",
        caption: "South slipway before the evening mist rolled in.",
        altText:
          "Photograph of a quiet wooden harbor pier disappearing into evening fog with a moored fishing boat and distant shore lights.",
        graphicKind: "harbor-fog",
      },
      {
        id: "l2-photo-seal",
        image: "/images/photos/l2-photo-seal.jpg",
        title: "Cargo Seal #409 — Drydock 3",
        takenAt: "Today, 20:52",
        caption: "Snapped near the north fence. Seal was already cut.",
        altText:
          "Photograph of dark mooring posts and a chain fence along the waterfront at night, city lights blurred across the water.",
        graphicKind: "cargo-seal",
        evidenceId: "l2-photos",
      },
      {
        id: "l2-photo-ferry",
        image: "/images/photos/l2-photo-ferry.jpg",
        title: "Ferry timetable",
        takenAt: "Today, 18:05",
        caption: "22:05 last crossing posted at terminal.",
        altText:
          "Photograph of a ferry moored at a foggy harbor terminal at night, its lights reflecting on the dark water.",
        graphicKind: "ferry-board",
      },
    ],
    calendar: [
      {
        id: "l2-cal-1",
        dateLabel: "Friday, Nov 08",
        timeRange: "20:30 - 21:30",
        title: "Pier 7 Sample Transfer",
        location: "South Harbor, Pier 7 Boathouse",
        note: "Transfer core jars to Elena's cooler before midnight.",
      },
      {
        id: "l2-cal-2",
        dateLabel: "Friday, Nov 08",
        timeRange: "22:05 - 22:35",
        title: "Last Night Ferry",
        location: "Terminal B -> North Spit",
        note: "Final crossing of the evening.",
      },
    ],
    music: {
      title: "Harbor Fog / Late Watch",
      cover: "/images/music/l2-main.jpg",
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "l2t1", title: "Breakwater Bell", artist: "M. Solis", duration: "4:18" },
        { id: "l2t2", title: "Low Tide Drift", artist: "E. Lindqvist", duration: "3:51" },
        { id: "l2t3", title: "Channel Marker", artist: "M. Solis", duration: "3:29" },
        { id: "l2t4", title: "Drydock Echo", artist: "S. Brandt", duration: "4:44" },
      ],
      playlists: [
        {
          id: "l2-list-2",
          cover: "/images/music/l2-list-2.jpg",
          title: "Slipway Radio",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l2b1", title: "Foghorn Dawn", artist: "M. Solis", duration: "3:48" },
            { id: "l2b2", title: "Mooring Rope", artist: "E. Lindqvist", duration: "4:09" },
            { id: "l2b3", title: "Salt on the Rail", artist: "S. Brandt", duration: "3:22" },
            { id: "l2b4", title: "North Spit", artist: "M. Solis", duration: "4:31" },
          ],
        },
        {
          id: "l2-list-3",
          cover: "/images/music/l2-list-3.jpg",
          title: "Watch Room",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l2c1", title: "Radio Check", artist: "S. Brandt", duration: "3:14" },
            { id: "l2c2", title: "Tide Table", artist: "E. Lindqvist", duration: "3:57" },
            { id: "l2c3", title: "Pier Seven", artist: "M. Solis", duration: "4:26" },
            { id: "l2c4", title: "Last Crossing", artist: "E. Lindqvist", duration: "3:40" },
          ],
        },
      ],
    },
    mail: [
      {
        id: "l2-mail-halstead",
        from: "Director Halstead",
        subject: "Urgent: Drydock 3 inspection moved to 06:00",
        time: "19:12",
        preview: "All estuary sediment archives are to be sealed pending internal review...",
        evidenceId: "l2-mail",
        body: [
          "Aris,",
          "Port Authority has moved tomorrow's Drydock 3 inspection to 06:00. All estuary sediment samples and logs must be turned over to my office tonight pending internal review.",
          "Do not release any cores to external conservation labs without written clearance.",
          "— R. Halstead",
        ],
      },
      {
        id: "l2-mail-elena",
        from: "Elena Vance",
        subject: "Re: Lab courier",
        time: "17:45",
        preview: "Courier confirmed for 07:30 at North Spit...",
        body: [
          "Aris,",
          "The independent lab courier is confirmed for 07:30 at North Spit. Once we get the jars across the channel, they can begin testing immediately.",
          "— Elena",
        ],
      },
      {
        id: "l2-mail-maint",
        from: "Harbor Maintenance",
        subject: "Weekly crane schedule",
        time: "Yesterday",
        preview: "Berth 2 crane servicing runs Monday 09:00 to 13:00...",
        body: [
          "Routine notice: Berth 2 gantry crane will be offline Monday 09:00 to 13:00 for cable inspection.",
        ],
      },
    ],
    maps: [
      {
        id: "l2-pin-pier7",
        name: "Pier 7 Boathouse (Slip 4)",
        coordinates: "51.4982° N, 0.0124° E",
        category: "Safe Drop",
        note: "Elena's boat moored at Slip 4. Estuary sample logs stored in boathouse safe.",
        evidenceId: "l2-maps",
      },
      {
        id: "l2-pin-drydock",
        name: "Drydock 3 Gate",
        coordinates: "51.5019° N, 0.0198° E",
        category: "Alert Location",
        note: "Badge #AT-204 swiped at 20:40 while Aris was at Pier 7.",
      },
    ],
    reviewSummary: [
      {
        source: "Messages (Port Dispatch)",
        fact: "Aris's badge (#AT-204) was swiped at Drydock 3 at 20:40 while Aris was at Pier 7. Port Dispatch is waiting for confirmation before the 23:00 shift lock.",
      },
      {
        source: "Mail (Director Halstead)",
        fact: "Director Halstead moved the Drydock 3 inspection to 06:00 and ordered all estuary sediment samples sealed before independent lab testing.",
      },
      {
        source: "Photo (Cargo Seal #409)",
        fact: "Aris photographed a cut security seal (#409) at Drydock 3 after the unauthorized badge swipe.",
      },
      {
        source: "Note (Locker 14B)",
        fact: "Aris moved the sediment logs to the Pier 7 boathouse safe near Elena's boat at Slip 4, and left his phone behind to avoid harbor Wi-Fi tracking.",
      },
    ],
    reviewPrompt: "Port Dispatch and Elena are both waiting. What do you do?",
    endings: {
      A: {
        id: "A",
        choiceLabel: "Report the cloned badge, cut seal, and Pier 7 safe to Port Dispatch.",
        heading: "Harbor lockdown",
        paragraphs: [
          "You message Port Dispatch with everything: the cloned badge alert at Drydock 3, the cut cargo seal photo, and the note indicating Aris moved the samples to Pier 7.",
          "Port Security triggers an immediate harbor lockdown at 22:45. Officers reach Slip 4 before Elena departs and impound the sediment cooler as 'contested chain-of-custody evidence' under Director Halstead's order.",
          "Aris is cleared of the unauthorized Drydock 3 entry, but the independent lab never receives the samples before the 06:00 inspection.",
        ],
      },
      B: {
        id: "B",
        choiceLabel: "Message Elena to check Slip 4 and leave Port Dispatch unanswered.",
        heading: "Across the channel",
        paragraphs: [
          "You send a brief message to Elena telling her Aris left his phone at the pier and that the boathouse safe at Slip 4 is ready.",
          "Elena retrieves the cooler from the safe twenty minutes before the 23:00 shift lock and crosses the channel to North Spit. Port Dispatch logs Aris's phone as missing and opens an administrative inquiry into the Drydock 3 swipe.",
          "By 09:00 the next morning, Aris contacts Elena from North Spit with independent lab receipts in hand, keeping the estuary data out of Halstead's internal freeze.",
        ],
      },
    },
  },

  3: {
    level: 3,
    caseCode: "Case 03",
    title: "Signal at Blackwood Station",
    owner: "Sora Takahashi",
    ownerRole: "Investigative Journalist",
    statusTime: "23:04",
    statusDate: "Tuesday, Dec 03",
    carrierText: "Metro 1x",
    lockScreen: {
      passcode: "2245",
      hint: "Four digits. The relay power dropped at Blackwood Station at 22:45.",
      wallpaperClue: "Transit notice: unscheduled relay maintenance 22:45–23:30",
      notifications: [
        {
          id: "l3-n1",
          kind: "message",
          app: "messages",
          time: "23:02",
          title: "Source 7",
          detail: "They're cutting power to the relay on Track 4 right now.",
          meta: "Messages",
        },
        {
          id: "l3-n2",
          kind: "voicemail",
          app: "voicememos",
          time: "22:48",
          title: "Booth B — 22:48",
          detail: "0:28 · recorded after the power drop",
          meta: "Voice Memos",
        },
        {
          id: "l3-n3",
          kind: "calendar",
          app: "calendar",
          time: "22:30",
          title: "Midnight Civic Broadcast",
          detail: "00:00 · Civic Radio 91.4 · Blackwood audit segment",
          meta: "Calendar · Civic Radio",
        },
        {
          id: "l3-n4",
          kind: "mail",
          app: "mail",
          time: "22:12",
          title: "Transit Control",
          detail: "Unscheduled relay maintenance on Track 4 until 23:30.",
          meta: "Mail",
        },
      ],
    },
    newspaper: {
      paperName: "THE METRO TRIBUNE",
      dateLine: "VOL. CXII · NO. 338 · SPECIAL TRANSIT DISPATCH",
      headline:
        "BLACKWOOD RELAY OUTAGE HALTS LINE 2; REPORTER'S PHONE FOUND IN BOOTH B",
      subheadline:
        "Midnight broadcast deadline looms as station security clears North Concourse",
      byline: "By City Desk",
      columns: [
        "An unscheduled power drop darkened Blackwood Station at 22:45 tonight, forcing emergency lighting across the mezzanine. Station attendants inspecting Press Booth B found journalist Sora Takahashi's unlocked phone still powered beside her microphone.",
        "Ms. Takahashi was preparing a midnight investigative broadcast for Civic Radio 91.4. With her producer awaiting final instructions, authorities have asked you to examine the device.",
      ],
      policeNote:
        "ASSIGNMENT: Explore all 9 apps—including Voice Memos and Files. Use the Highlighter to pin all 5 key clues to your board, connect them with the Red Marker, and decide how the midnight broadcast proceeds.",
    },
    apps: [
      "messages",
      "notes",
      "photos",
      "calendar",
      "music",
      "mail",
      "maps",
      "voicememos",
      "files",
    ],
    pinCatalog: [
      {
        id: "l3-messages",
        title: "Source 7 Warning",
        source: "Messages",
        snippet:
          "Track 4 relay power cut. Source 7 won't go on record until Thursday's shift transfer.",
        kind: "index",
        defaultX: 8,
        defaultY: 10,
        isRequired: true,
      },
      {
        id: "l3-voicememos",
        title: "Booth B Memo 22:48",
        source: "Voice Memos",
        snippet:
          "Maintenance vest clearing cameras. Drive moved to Locker 09; legal hold stands.",
        kind: "clipping",
        defaultX: 52,
        defaultY: 12,
        isRequired: true,
      },
      {
        id: "l3-files",
        title: "Line 2 Audit PDF",
        source: "Files",
        snippet:
          "Three September emergency brake bypasses authorized with zero public safety disclosure.",
        kind: "index",
        defaultX: 10,
        defaultY: 44,
        isRequired: true,
      },
      {
        id: "l3-mail",
        title: "Legal Hold Notice",
        source: "Mail",
        snippet:
          "Airing logs without a second corroborating source will trigger an immediate injunction.",
        kind: "clipping",
        defaultX: 52,
        defaultY: 44,
        isRequired: true,
      },
      {
        id: "l3-notes",
        title: "Locker 09: Code 4819",
        source: "Notes",
        snippet:
          "Drive in North Concourse Locker 09 (4819). Tell Kenji to pull midnight slot until Thursday.",
        kind: "sticky",
        defaultX: 28,
        defaultY: 70,
        isRequired: true,
      },
    ],
    requiredEvidenceIds: [
      "l3-messages",
      "l3-voicememos",
      "l3-files",
      "l3-mail",
      "l3-notes",
    ],
    hints: [
      "With the Highlighter tool, open Messages -> Source 7 and highlight the thread.",
      "Open Voice Memos -> 'Booth B — 22:48' and highlight the recording.",
      "Open Files -> 'blackwood_audit_summary.pdf' and highlight the document.",
      "Open Mail -> Legal Desk and highlight the hold notice email.",
      "Open Notes -> 'Backup drop' and highlight the Locker 09 code and contingency plan.",
    ],
    messages: [
      {
        id: "kenji",
        contact: "Kenji (Producer)",
        role: "Civic Radio 91.4",
        unread: true,
        messages: [
          {
            id: "l3k1",
            sender: "Kenji",
            time: "22:15",
            text: "Broadcast slot is locked for 00:00. Upload the Blackwood audit as soon as you're in Booth B.",
          },
          {
            id: "l3k2",
            sender: "Sora",
            time: "22:24",
            isOwner: true,
            text: "Station power just flickered. Moving files to an offline drive.",
          },
          {
            id: "l3k3",
            sender: "Kenji",
            time: "23:01",
            text: "Sora, we're 59 minutes to air. Where is the drive? Should I run the segment?",
          },
        ],
      },
      {
        id: "source7",
        contact: "Source 7",
        role: "Transit Engineer",
        evidenceId: "l3-messages",
        messages: [
          {
            id: "l3s1",
            sender: "Source 7",
            time: "22:38",
            text: "They're cutting power to the relay on Track 4 right now. Do not use station Wi-Fi.",
          },
          {
            id: "l3s2",
            sender: "Sora",
            time: "22:41",
            isOwner: true,
            text: "Understood. Will you go on record before midnight?",
          },
          {
            id: "l3s3",
            sender: "Source 7",
            time: "22:43",
            text: "Not tonight. Wait until Thursday when my shift transfers, or legal will trace the log to me.",
          },
        ],
      },
      {
        id: "transit",
        contact: "Transit Control",
        role: "Service Bulletin",
        messages: [
          {
            id: "l3t1",
            sender: "Transit Control",
            time: "22:45",
            text: "Blackwood Station: Unscheduled relay maintenance 22:45 - 23:30. Platforms closed.",
          },
        ],
      },
    ],
    notes: [
      {
        id: "l3-note-drop",
        title: "Backup drop",
        updatedAt: "Today, 22:54",
        evidenceId: "l3-notes",
        body: [
          "Encrypted drive placed in Locker 09, North Concourse. Code: 4819.",
          "If relay power drops and I leave the station, tell Kenji to pull the midnight segment and wait for Source 7's Thursday corroboration.",
        ],
      },
      {
        id: "l3-note-questions",
        title: "Interview questions",
        updatedAt: "Today, 18:10",
        body: [
          "1. Who authorized the three Line 2 brake bypasses in September?",
          "2. Why were maintenance signatures omitted from the public safety log?",
        ],
      },
      {
        id: "l3-note-coffee",
        title: "Night desk",
        updatedAt: "Monday, 23:40",
        body: ["Thermos + extra XLR cable in Booth B drawer."],
      },
    ],
    photos: [
      {
        id: "l3-photo-relay",
        image: "/images/photos/l3-photo-relay.jpg",
        title: "Track 4 Relay Cabinet",
        takenAt: "Today, 22:46",
        caption: "Open panel near Track 4 maintenance stairs.",
        altText:
          "Photograph of a dim underground utility room with fluorescent ceiling lights and closed electrical panels along the walls.",
        graphicKind: "relay-cabinet",
      },
      {
        id: "l3-photo-platform",
        image: "/images/photos/l3-photo-platform.jpg",
        title: "Blackwood Platform",
        takenAt: "Today, 22:50",
        caption: "Emergency lights only after 22:45.",
        altText:
          "Photograph of a long empty underground passage lit by cool overhead strips, wet floor reflecting the lights.",
        graphicKind: "blackwood-platform",
      },
      {
        id: "l3-photo-mic",
        image: "/images/photos/l3-photo-mic.jpg",
        title: "Booth B Desk",
        takenAt: "Today, 22:20",
        caption: "Before the power flicker.",
        altText:
          "Photograph of a studio spotlight and softbox on stands inside a dark booth, with a faint red light glowing.",
        graphicKind: "studio-mic",
      },
    ],
    calendar: [
      {
        id: "l3-cal-1",
        dateLabel: "Tuesday, Dec 03",
        timeRange: "22:30 - 23:15",
        title: "Booth B Field Recording",
        location: "Blackwood Station, Concourse Level",
        note: "Record intro track for midnight broadcast.",
      },
      {
        id: "l3-cal-2",
        dateLabel: "Wednesday, Dec 04",
        timeRange: "00:00 - 00:30",
        title: "Midnight Civic Broadcast",
        location: "Civic Radio 91.4",
        note: "Blackwood Line 2 safety audit segment.",
      },
    ],
    music: {
      title: "Dead Air / Night Desk",
      cover: "/images/music/l3-main.jpg",
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "l3t1", title: "Third Rail Hum", artist: "Y. Mori", duration: "3:18" },
        { id: "l3t2", title: "Concourse 09", artist: "A. Lind", duration: "4:02" },
        { id: "l3t3", title: "Carrier Wave", artist: "Y. Mori", duration: "3:47" },
        { id: "l3t4", title: "Before Sign-Off", artist: "R. Das", duration: "4:21" },
      ],
      playlists: [
        {
          id: "l3-list-2",
          cover: "/images/music/l3-list-2.jpg",
          title: "Concourse Tapes",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l3b1", title: "Emergency Lighting", artist: "Y. Mori", duration: "3:34" },
            { id: "l3b2", title: "Press Booth B", artist: "A. Lind", duration: "4:10" },
            { id: "l3b3", title: "Last Northbound", artist: "R. Das", duration: "3:26" },
            { id: "l3b4", title: "Mezzanine Echo", artist: "Y. Mori", duration: "4:05" },
          ],
        },
        {
          id: "l3-list-3",
          cover: "/images/music/l3-list-3.jpg",
          title: "Off the Record",
          subtitle: "4 tracks, saved offline",
          tracks: [
            { id: "l3c1", title: "Source Seven", artist: "A. Lind", duration: "3:19" },
            { id: "l3c2", title: "Hold Notice", artist: "R. Das", duration: "3:54" },
            { id: "l3c3", title: "Locker 09", artist: "Y. Mori", duration: "2:58" },
            { id: "l3c4", title: "Thursday Shift", artist: "A. Lind", duration: "4:24" },
          ],
        },
      ],
    },
    mail: [
      {
        id: "l3-mail-legal",
        from: "Legal Desk (Civic Radio)",
        subject: "Hold notice on Blackwood segment",
        time: "21:50",
        preview: "Do not air internal brake bypass logs without a second corroborating source...",
        evidenceId: "l3-mail",
        body: [
          "Sora & Kenji,",
          "If we air the September brake bypass logs tonight relying solely on an unverified document, Transit Operations will obtain an emergency injunction by 08:00 and freeze our entire transit series.",
          "Wait until your second corroborating source is on record before broadcasting.",
          "— Legal Desk",
        ],
      },
      {
        id: "l3-mail-kenji",
        from: "Kenji Sato",
        subject: "Off-network upload link",
        time: "21:10",
        preview: "Use courier drop if station Wi-Fi goes down...",
        body: [
          "Sora,",
          "If the station network drops, leave the encrypted drive in a concourse locker and text me the number. I can send a runner before 23:30.",
          "— Kenji",
        ],
      },
      {
        id: "l3-mail-admin",
        from: "Station Admin",
        subject: "Booth B keycard renewal",
        time: "Monday",
        preview: "Press booth access extended through December 31...",
        body: [
          "Your press booth access for Blackwood Station has been extended through December 31.",
        ],
      },
    ],
    maps: [
      {
        id: "l3-pin-booth",
        name: "Blackwood Booth B",
        coordinates: "35.6812° N, 139.7671° E",
        category: "Current Location",
        note: "Press booth on mezzanine level; running on emergency battery.",
      },
      {
        id: "l3-pin-locker",
        name: "North Concourse Locker 09",
        coordinates: "35.6820° N, 139.7679° E",
        category: "Dead Drop",
        note: "Public luggage lockers near North Exit.",
      },
    ],
    voicememos: [
      {
        id: "l3-vm-booth",
        title: "Booth B — 22:48",
        recordedAt: "Today, 22:48",
        duration: "0:28",
        evidenceId: "l3-voicememos",
        segments: [
          {
            timestamp: "00:00",
            speaker: "Sora",
            text: "22:48, inside Booth B. The Track 4 relay power just dropped.",
          },
          {
            timestamp: "00:09",
            speaker: "Sora",
            text: "Someone in a maintenance vest is clearing the concourse cameras. I'm moving the drive to Locker 09 and leaving my phone here so they don't stop me at the exit.",
          },
          {
            timestamp: "00:21",
            speaker: "Sora",
            text: "Tell Kenji: Legal's hold notice still stands until Thursday.",
          },
        ],
      },
      {
        id: "l3-vm-chime",
        title: "Platform announcement test",
        recordedAt: "Today, 22:12",
        duration: "0:11",
        segments: [
          {
            timestamp: "00:00",
            speaker: "Ambient",
            text: "Station chime followed by 'Last northbound train departing Platform 2.'",
          },
        ],
      },
    ],
    files: [
      {
        id: "l3-file-audit",
        filename: "blackwood_audit_summary.pdf",
        size: "412 KB",
        modifiedAt: "Today, 21:05",
        summary: "Internal Line 2 maintenance & safety bypass extract.",
        evidenceId: "l3-files",
        excerpt: [
          "LINE 2 SAFETY LOG — SEPTEMBER EXTRACT",
          "Three emergency brake bypasses authorized during peak commuter hours (Sept 11, Sept 18, Sept 24).",
          "Sign-off: Transit Operations Directorate. Public safety disclosure: NONE FILED.",
        ],
      },
      {
        id: "l3-file-press",
        filename: "press_credentials_renewal.pdf",
        size: "128 KB",
        modifiedAt: "Nov 28",
        summary: "Annual municipal press pass confirmation.",
        excerpt: [
          "Civic Radio 91.4 — Press Credential #CR-882 valid through Dec 31.",
        ],
      },
    ],
    reviewSummary: [
      {
        source: "Messages (Source 7)",
        fact: "Source 7 warned that Track 4 relay power was being cut and asked Sora to wait until Thursday's shift transfer before going on record.",
      },
      {
        source: "Voice Memo (Booth B — 22:48)",
        fact: "Sora recorded that someone was clearing concourse cameras, so she moved the encrypted drive to Locker 09 and left her phone behind.",
      },
      {
        source: "Files (blackwood_audit_summary.pdf)",
        fact: "The audit shows three unauthorized emergency brake bypasses on Line 2 in September with no public disclosure.",
      },
      {
        source: "Mail (Legal Desk)",
        fact: "Civic Radio's Legal Desk warned that airing the logs without a second corroborating source will trigger an injunction freezing the entire series.",
      },
      {
        source: "Note (Backup drop)",
        fact: "Sora left Locker 09's code (4819) and instructed Kenji to pull the midnight segment and wait for Source 7's Thursday corroboration.",
      },
    ],
    reviewPrompt: "Kenji is waiting at the broadcast console. What do you send?",
    endings: {
      A: {
        id: "A",
        choiceLabel: "Send Kenji the Locker 09 code (4819) and tell him to air the audit at midnight.",
        heading: "Live at midnight",
        paragraphs: [
          "You text Kenji the Locker 09 code and tell him the story is too urgent to hold. A courier retrieves the encrypted drive, and Civic Radio airs the September brake bypass logs at 00:00.",
          "Commuters wake up to headlines demanding answers. By 08:30, however, Transit Operations secures an emergency court injunction blocking follow-up broadcasts and forcing Source 7 into silence.",
          "Sora is safe, but her broader investigation into the transit directorate is stalled in legal filings.",
        ],
      },
      B: {
        id: "B",
        choiceLabel: "Send Kenji the Locker 09 code (4819) with Sora's instruction to hold until Thursday.",
        heading: "Dead air, clean record",
        paragraphs: [
          "You text Kenji the Locker 09 code along with Sora's exact instruction: secure the drive, pull the midnight slot, and wait for Source 7's Thursday shift transfer.",
          "At 00:00, Civic Radio plays archival music instead of the exposé. Kenji is frustrated by the lost scoop, and Transit Operations assumes the leak failed.",
          "On Thursday morning, Source 7 transfers shifts and goes on record alongside Sora's audit. The full verified report airs with Legal's backing and triggers an uncontested public safety hearing.",
        ],
      },
    },
  },

  4: CASE_04,

  5: CASE_05,
};
