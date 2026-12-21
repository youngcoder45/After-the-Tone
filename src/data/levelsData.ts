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

export type LevelNumber = 1 | 2 | 3;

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
  graphicKind:
    | "train-window"
    | "blue-box"
    | "harbor-fog"
    | "cargo-seal"
    | "ferry-board"
    | "relay-cabinet"
    | "blackwood-platform"
    | "studio-mic";
  evidenceId?: string;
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
  introKicker: string;
  introParagraphs: string[];
  apps: Exclude<AppId, "home">[];
  requiredEvidenceIds: string[];
  hints: string[];
  messages: MessageThread[];
  notes: NoteEntry[];
  photos: PhotoEntry[];
  calendar: CalendarEvent[];
  music: {
    title: string;
    subtitle: string;
    tracks: PlaylistTrack[];
  };
  mail?: MailEntry[];
  maps?: MapPin[];
  voicememos?: VoiceMemoEntry[];
  files?: FileEntry[];
  reviewSummary: ReviewFact[];
  reviewPrompt: string;
  endings: Record<"A" | "B", EndingContent>;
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
    introKicker: "Case 01 · Commuter Line",
    introParagraphs: [
      "It is late evening on a nearly empty commuter train. On the seat across from you sits an unlocked phone with a muted blue case.",
      "The screen wakes to a missed message. Its owner, photographer Mira Sen, appears to have left the phone behind on purpose. Explore her apps to understand why she disappeared from contact before deciding how to answer the person looking for her.",
    ],
    apps: ["messages", "notes", "photos", "calendar", "music"],
    requiredEvidenceIds: ["l1-messages", "l1-notes", "l1-photos"],
    hints: [
      "Start with Messages and open the unread conversation from Aarav to see where Mira was headed tonight.",
      "Check Notes carefully. One entry explains what Mira planned to do if the projection room had already been opened.",
      "Open Photos to inspect the image of the blue archival box labeled for the projection room.",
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
        title: "Last train window",
        takenAt: "Today, 21:18",
        caption: "21:14 local, empty carriage past Central.",
        altText:
          "Illustration of a quiet evening train carriage window showing distant platform lights and dark tracks outside.",
        graphicKind: "train-window",
      },
      {
        id: "photo-box",
        title: "Negatives — Projection Room",
        takenAt: "Tuesday, 17:40",
        caption: "Shelf by the spare projector, upper cabinet.",
        altText:
          "Illustration of a muted blue archival storage box resting on a wooden shelf, with a clear white paper label reading 'Negatives — Projection Room'.",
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
      },
    ],
    music: {
      title: "Late Train / Darkroom",
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "t1", title: "Platform Four Rain", artist: "Nadia K.", duration: "3:42" },
        { id: "t2", title: "Sodium Lamp Study", artist: "T. Varma", duration: "4:15" },
        { id: "t3", title: "Silver Halide", artist: "K. Okafor", duration: "2:58" },
        { id: "t4", title: "Last Reel Home", artist: "Nadia K.", duration: "4:04" },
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
    introKicker: "Case 02 · South Harbor",
    introParagraphs: [
      "A damp wind sweeps across the South Harbor pier after the 22:05 ferry pulls away. On a wooden bench near the slipway, a ruggedized phone buzzes once and goes quiet.",
      "It belongs to Dr. Aris Thorne, a marine archivist investigating estuary sediment records. Two more apps are available on this device—Mail and Maps. Piece together where Aris went and why someone used his access badge before deciding who to contact.",
    ],
    apps: ["messages", "notes", "photos", "calendar", "music", "mail", "maps"],
    requiredEvidenceIds: ["l2-messages", "l2-notes", "l2-mail", "l2-photos"],
    hints: [
      "In Messages, check the Port Dispatch alert—compare the gate location with where Aris actually was.",
      "Open Mail to read the message from Director Halstead about the 06:00 inspection.",
      "In Notes, read 'Locker 14B' to see where Aris moved the estuary samples.",
      "In Photos, inspect the close-up of the cargo seal tag from Drydock 3.",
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
        title: "Pier 7 in fog",
        takenAt: "Today, 20:15",
        caption: "South slipway before the evening mist rolled in.",
        altText:
          "Illustration of a quiet wooden harbor pier under evening fog with a single lantern.",
        graphicKind: "harbor-fog",
      },
      {
        id: "l2-photo-seal",
        title: "Cargo Seal #409 — Drydock 3",
        takenAt: "Today, 20:52",
        caption: "Snapped near the north fence. Seal was already cut.",
        altText:
          "Illustration of a broken steel harbor security tag labeled 'SEAL #409 — DRYDOCK 3' resting on concrete.",
        graphicKind: "cargo-seal",
        evidenceId: "l2-photos",
      },
      {
        id: "l2-photo-ferry",
        title: "Ferry timetable",
        takenAt: "Today, 18:05",
        caption: "22:05 last crossing posted at terminal.",
        altText:
          "Illustration of a harbor ferry departure board showing the 22:05 North Spit crossing.",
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
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "l2t1", title: "Breakwater Bell", artist: "M. Solis", duration: "4:18" },
        { id: "l2t2", title: "Low Tide Drift", artist: "E. Lindqvist", duration: "3:51" },
        { id: "l2t3", title: "Channel Marker", artist: "M. Solis", duration: "3:29" },
        { id: "l2t4", title: "Drydock Echo", artist: "S. Brandt", duration: "4:44" },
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
    introKicker: "Case 03 · Blackwood Transit",
    introParagraphs: [
      "A localized power fault has darkened Blackwood Station. Inside Booth B, an auxiliary press desk still hums on backup battery—and sitting beside the microphone is Sora Takahashi's unlocked phone.",
      "This device includes two new tools: Voice Memos and Files. Sora's midnight radio broadcast is less than an hour away, and her producer is waiting for a decision. Uncover what happened at Track 4 before choosing how the story goes to air.",
    ],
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
    requiredEvidenceIds: [
      "l3-messages",
      "l3-voicememos",
      "l3-files",
      "l3-mail",
      "l3-notes",
    ],
    hints: [
      "In Messages, read the thread from Source 7 about the power cut on Track 4.",
      "Open Voice Memos and read the transcript of 'Booth B — 22:48'.",
      "Check Files for 'blackwood_audit_summary.pdf' to see what the brake bypass logs reveal.",
      "In Mail, read the Legal Desk warning about publishing without a second corroborating source.",
      "In Notes, open 'Backup drop' to find the Locker 09 code and Sora's contingency instruction.",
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
        body: [
          "Thermos + extra XLR cable in Booth B drawer.",
        ],
      },
    ],
    photos: [
      {
        id: "l3-photo-relay",
        title: "Track 4 Relay Cabinet",
        takenAt: "Today, 22:46",
        caption: "Open panel near Track 4 maintenance stairs.",
        altText:
          "Illustration of an open steel transit relay cabinet with a warning tag reading 'RELAY 4B — BYPASS ACTIVE'.",
        graphicKind: "relay-cabinet",
      },
      {
        id: "l3-photo-platform",
        title: "Blackwood Platform",
        takenAt: "Today, 22:50",
        caption: "Emergency lights only after 22:45.",
        altText:
          "Illustration of a darkened underground transit platform lit only by low emergency strips.",
        graphicKind: "blackwood-platform",
      },
      {
        id: "l3-photo-mic",
        title: "Booth B Desk",
        takenAt: "Today, 22:20",
        caption: "Before the power flicker.",
        altText:
          "Illustration of a radio broadcast microphone and notepad on a dark studio desk.",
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
      subtitle: "4 tracks, saved offline",
      tracks: [
        { id: "l3t1", title: "Third Rail Hum", artist: "Y. Mori", duration: "3:18" },
        { id: "l3t2", title: "Concourse 09", artist: "A. Lind", duration: "4:02" },
        { id: "l3t3", title: "Carrier Wave", artist: "Y. Mori", duration: "3:47" },
        { id: "l3t4", title: "Before Sign-Off", artist: "R. Das", duration: "4:21" },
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
};
