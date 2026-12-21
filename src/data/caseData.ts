export type ClueId = "messages" | "notes" | "photos";

export type AppId = "home" | "messages" | "notes" | "photos" | "calendar" | "music";

export interface MessageEntry {
  id: string;
  sender: "Aarav" | "Mira";
  time: string;
  text: string;
}

export interface NoteEntry {
  id: string;
  title: string;
  updatedAt: string;
  body: string[];
  isClue: boolean;
}

export interface PhotoEntry {
  id: string;
  title: string;
  takenAt: string;
  caption: string;
  altText: string;
  isClue: boolean;
}

export interface CalendarEvent {
  id: string;
  dateLabel: string;
  timeRange: string;
  title: string;
  location: string;
  note: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
}

export const PHONE_OWNER = "Mira Sen";
export const PHONE_STATUS_TIME = "21:42";
export const PHONE_STATUS_DATE = "Thursday, Oct 17";

export const CLUE_LABELS: Record<ClueId, string> = {
  messages: "Messages",
  notes: "Notes",
  photos: "Photos",
};

export const AARAV_MESSAGES: MessageEntry[] = [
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
    text: "If I find the blue box, I'll take it somewhere safe. Please don't tell anyone yet.",
  },
  {
    id: "m5",
    sender: "Aarav",
    time: "21:36",
    text: "I'm outside. Your phone is going straight to voicemail. Where are you?",
  },
];

export const NOTES_ENTRIES: NoteEntry[] = [
  {
    id: "note-backup",
    title: "If the room is open",
    updatedAt: "Today, 20:55",
    body: [
      "If the room has already been opened, leave the phone on the train and meet Leela at the café. Don't send the negatives until I know who entered.",
      "Do not call Aarav from this number.",
    ],
    isClue: true,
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
    isClue: false,
  },
];

export const PHOTOS_ENTRIES: PhotoEntry[] = [
  {
    id: "photo-train",
    title: "Last train window",
    takenAt: "Today, 21:18",
    caption: "21:14 local, empty carriage past Central.",
    altText:
      "Illustration of a quiet evening train carriage window showing distant platform lights and dark tracks outside.",
    isClue: false,
  },
  {
    id: "photo-box",
    title: "Negatives — Projection Room",
    takenAt: "Tuesday, 17:40",
    caption: "Shelf by the spare projector, upper cabinet.",
    altText:
      "Illustration of a muted blue archival storage box resting on a wooden shelf, with a clear white paper label reading 'Negatives — Projection Room'.",
    isClue: true,
  },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "cal-orion",
    dateLabel: "Thursday, Oct 17",
    timeRange: "21:00 - 21:45",
    title: "Orion Cinema, Projection Room",
    location: "Orion Community Cinema, Market Lane",
    note: "Retrieve archival box before Friday demolition crew arrives. Meet Aarav after 21:00.",
  },
];

export const MUSIC_PLAYLIST = {
  title: "Late Train / Darkroom",
  subtitle: "4 tracks, saved offline",
  tracks: [
    {
      id: "t1",
      title: "Platform Four Rain",
      artist: "Nadia K.",
      duration: "3:42",
    },
    {
      id: "t2",
      title: "Sodium Lamp Study",
      artist: "T. Varma",
      duration: "4:15",
    },
    {
      id: "t3",
      title: "Silver Halide",
      artist: "K. Okafor",
      duration: "2:58",
    },
    {
      id: "t4",
      title: "Last Reel Home",
      artist: "Nadia K.",
      duration: "4:04",
    },
  ] as PlaylistTrack[],
};

export interface EndingContent {
  id: "A" | "B";
  choiceLabel: string;
  heading: string;
  paragraphs: string[];
}

export const ENDINGS: Record<"A" | "B", EndingContent> = {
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
    choiceLabel:
      "Respect Mira's request and send Aarav only a limited reassurance.",
    heading: "After the tone",
    paragraphs: [
      "You reply to Aarav briefly: you found Mira's phone on the train, she left a note indicating she has a plan, and she asked that nothing be shared yet.",
      "Aarav stays outside the Orion for another half hour, frustrated by the lack of detail, before heading home. You leave the phone with the station lost-property desk before the last stop.",
      "Late the following afternoon, Mira contacts Aarav from another number to confirm that both she and the negatives are safe.",
      "The demolition notice at the Orion remains unresolved, but Mira has kept control of the box and can decide when and how to make the photographs public.",
    ],
  },
};
