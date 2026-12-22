import type { LevelConfig } from "@/data/levelsData";

// Case 04 — The Glasshouse Ledger
export const CASE_04: LevelConfig = {
  level: 4,
  caseCode: "Case 04",
  title: "The Glasshouse Ledger",
  owner: "Noor Haddad",
  ownerRole: "Botanical Illustrator",
  statusTime: "20:26",
  statusDate: "Wednesday, Sep 18",
  carrierText: "No Service",
  lockScreen: {
    passcode: "2010",
    hint: "Four digits. The grounds keeper found the phone at the east gate at 20:10.",
    wallpaperClue: "Gate log line: east gate closed · 20:10",
    notifications: [
      {
        id: "l4-n1",
        kind: "message",
        app: "messages",
        time: "20:22",
        title: "Tessa",
        detail: "The van is at the gate. Where are you?",
      },
      {
        id: "l4-n2",
        kind: "reminder",
        app: "reminders",
        time: "20:10",
        title: "East gate log",
        detail: "Gate closed · 20:10 · Grounds keeper on rounds",
        meta: "Reminders",
      },
      {
        id: "l4-n3",
        kind: "calendar",
        app: "calendar",
        time: "19:30",
        title: "Glasshouse Packing Window",
        detail: "19:30 – 20:30 · Municipal Glasshouse, Palm House",
        meta: "Calendar · Palm House",
      },
      {
        id: "l4-n4",
        kind: "mail",
        app: "mail",
        time: "18:45",
        title: "Dr. Okafor",
        detail: "Bring the ledger itself, not scans, before 09:30.",
        meta: "Mail",
      },
    ],
  },
  newspaper: {
    paperName: "THE RIVERSIDE LEDGER",
    dateLine: "VOL. LXXII · NO. 262 · EVENING GARDEN EDITION",
    headline:
      "GLASSHOUSE ARCHIVE MISSING AFTER NIGHT POWER CUT; ILLUSTRATOR UNREACHED",
    subheadline:
      "Phone recovered beside the east gate of the old municipal glasshouse",
    byline: "By Civic Desk",
    columns: [
      "The old municipal glasshouse closed its doors to the public tonight as contractors arrived to pack the building ahead of a private sale. Botanical illustrator Noor Haddad had spent three months cataloguing its Victorian seed archive.",
      "At 20:10, a grounds keeper found an unlocked phone beside the east gate with a brass tag tucked under its case. Ms. Haddad has not answered calls. The council says nothing from the archive has been removed.",
    ],
    policeNote:
      "ASSIGNMENT: Examine Noor Haddad's phone. Use the Highlighter to pin the key clues, then connect them into one unbroken chain with the Red Marker before you send a reply.",
  },
  apps: ["messages", "notes", "photos", "calendar", "music", "mail", "maps", "files"],
  pinCatalog: [
    {
      id: "l4-messages",
      title: "Tessa: Move the ledger",
      source: "Messages",
      snippet:
        "The council van is coming at 20:30. Ledger is in the dry cistern under Bench 12. Don't post the scans yet.",
      kind: "index",
      defaultX: 8,
      defaultY: 10,
      isRequired: true,
    },
    {
      id: "l4-notes",
      title: "Bench 12",
      source: "Notes",
      snippet:
        "Ledger wrapped in oilcloth in the cistern under Bench 12. Leave phone at east gate. Call Dr. Okafor by 21:00.",
      kind: "sticky",
      defaultX: 52,
      defaultY: 14,
      isRequired: true,
    },
    {
      id: "l4-photos",
      title: "Brass tag — Cistern key",
      source: "Photos",
      snippet:
        "Brass key tagged 'BENCH 12 — DRY CISTERN' photographed on the potting bench.",
      kind: "polaroid",
      defaultX: 12,
      defaultY: 48,
      isRequired: true,
    },
    {
      id: "l4-mail",
      title: "Herbarium transfer",
      source: "Mail",
      snippet:
        "Dr. Okafor: bring the ledger itself, not scans, to the reading room before 09:30. Halden Estates offered to archive it privately.",
      kind: "clipping",
      defaultX: 50,
      defaultY: 54,
      isRequired: true,
    },
    {
      id: "l4-files",
      title: "Glasshouse inventory",
      source: "Files",
      snippet:
        "1898 seed ledger valued at £48,000; sale contract excludes all archive material from council custody.",
      kind: "index",
      defaultX: 30,
      defaultY: 74,
      isRequired: false,
    },
  ],
  requiredEvidenceIds: ["l4-messages", "l4-notes", "l4-photos", "l4-mail"],
  hints: [
    "With the Highlighter tool, open Messages -> Tessa and highlight the thread about the council van.",
    "Open Notes -> 'Bench 12' and click the note to pin where Noor hid the ledger.",
    "Open Photos -> 'Brass tag — Cistern key' and highlight the photograph.",
    "Open Mail -> Dr. Okafor and highlight the Herbarium transfer email.",
  ],
  messages: [
    {
      id: "tessa",
      contact: "Tessa",
      role: "Glasshouse Volunteer",
      unread: true,
      evidenceId: "l4-messages",
      messages: [
        {
          id: "l4m1",
          sender: "Tessa",
          time: "18:52",
          text: "The council van is coming at 20:30 to clear the potting room. Have you found the 1898 ledger?",
        },
        {
          id: "l4m2",
          sender: "Noor",
          time: "19:06",
          isOwner: true,
          text: "I found it in the palm house cabinet. I'm wrapping it in oilcloth and moving it to the dry cistern under Bench 12.",
        },
        {
          id: "l4m3",
          sender: "Tessa",
          time: "19:08",
          text: "Should I bring the scanning kit? I can post the pages tonight so Halden Estates cannot bury them.",
        },
        {
          id: "l4m4",
          sender: "Noor",
          time: "19:15",
          isOwner: true,
          text: "Not yet. Don't post the scans until Dr. Okafor has seen the ledger. I'm leaving my phone at the east gate so the council cannot track it to the cistern.",
        },
        {
          id: "l4m5",
          sender: "Tessa",
          time: "20:21",
          text: "The van is at the gate. Where are you?",
        },
      ],
    },
    {
      id: "printer",
      contact: "Riverside Print Shop",
      role: "Print Order",
      messages: [
        {
          id: "l4p1",
          sender: "Print Shop",
          time: "Yesterday",
          text: "Your order of 50 archive envelopes is ready for collection.",
        },
      ],
    },
  ],
  notes: [
    {
      id: "l4-note-bench",
      title: "Bench 12",
      updatedAt: "Today, 20:02",
      evidenceId: "l4-notes",
      body: [
        "Ledger is wrapped in oilcloth inside the dry cistern under Bench 12. The brass key is with the tag in my jacket.",
        "If I don't call by 21:00, contact Dr. Okafor at the Riverside Herbarium. Do not hand anything to Halden Estates.",
        "Leave phone at the east gate before the council van arrives.",
      ],
    },
    {
      id: "l4-note-seeds",
      title: "Illustration list",
      updatedAt: "Tuesday, 16:40",
      body: [
        "Palm house fern plate — finished",
        "Seed packets 41–58 — ink outlines",
        "Cover drawing: the 1898 ledger open at the fold-out map",
      ],
    },
    {
      id: "l4-note-hours",
      title: "Glasshouse hours",
      updatedAt: "Monday, 09:15",
      body: ["Public hours end at 17:00.", "Contractors allowed on site after 19:30."],
    },
  ],
  photos: [
    {
      id: "l4-photo-palm",
      image: "/images/photos/l4-photo-palm.jpg",
      title: "Palm house roof",
      takenAt: "Today, 18:20",
      caption: "Late sun through the glass after the last visitors left.",
      altText:
        "Photograph of a glasshouse roof with iron ribs and warm evening light filtering through misty panes above palm fronds.",
      graphicKind: "harbor-fog",
    },
    {
      id: "l4-photo-key",
      image: "/images/photos/l4-photo-key.jpg",
      title: "Brass tag — Cistern key",
      takenAt: "Today, 19:34",
      caption: "Found in the jacket pocket. Tag reads 'BENCH 12 — DRY CISTERN'.",
      altText:
        "Photograph of potted green plants on a wooden sill in front of a softly lit greenhouse window.",
      graphicKind: "brass-tag",
      evidenceId: "l4-photos",
    },
    {
      id: "l4-photo-bench",
      image: "/images/photos/l4-photo-bench.jpg",
      title: "Bench 12 stone floor",
      takenAt: "Today, 19:28",
      caption: "The cistern lid sits under the lower shelf.",
      altText:
        "Photograph of a sunlit glasshouse interior with an arched window wall, potted plants, and a wooden table in the center.",
      graphicKind: "greenhouse-floor",
    },
  ],
  calendar: [
    {
      id: "l4-cal-1",
      dateLabel: "Wednesday, Sep 18",
      timeRange: "19:30 - 20:30",
      title: "Glasshouse Packing Window",
      location: "Municipal Glasshouse, Palm House",
      note: "Contractors collect the potting room crates. Remove the 1898 ledger before 20:30.",
    },
    {
      id: "l4-cal-2",
      dateLabel: "Thursday, Sep 19",
      timeRange: "09:00 - 09:30",
      title: "Herbarium Reading Room",
      location: "Riverside Herbarium, East Wing",
      note: "Meet Dr. Okafor with the original ledger.",
    },
  ],
  music: {
    title: "Glasshouse / Rain on Glass",
    cover: "/images/music/l4-main.jpg",
    subtitle: "4 tracks, saved offline",
    tracks: [
      { id: "l4t1", title: "Conservatory Drizzle", artist: "Lena Marsh", duration: "3:36" },
      { id: "l4t2", title: "Fern Room", artist: "Ivo Petrov", duration: "4:08" },
      { id: "l4t3", title: "Iron and Ivy", artist: "Lena Marsh", duration: "3:12" },
      { id: "l4t4", title: "Last Visitor", artist: "H. Sato", duration: "4:27" },
    ],
    playlists: [
      {
        id: "l4-list-2",
        cover: "/images/music/l4-list-2.jpg",
        title: "Morning Watering",
        subtitle: "4 tracks, saved offline",
        tracks: [
          { id: "l4b1", title: "Mist Can", artist: "Ivo Petrov", duration: "2:54" },
          { id: "l4b2", title: "Seed Paper", artist: "Lena Marsh", duration: "3:41" },
          { id: "l4b3", title: "East Wing Light", artist: "H. Sato", duration: "4:16" },
          { id: "l4b4", title: "Reading Room", artist: "M. Adeyemi", duration: "3:30" },
        ],
      },
      {
        id: "l4-list-3",
        cover: "/images/music/l4-list-3.jpg",
        title: "Night Bus Home",
        subtitle: "4 tracks, saved offline",
        tracks: [
          { id: "l4c1", title: "Riverside Stop", artist: "H. Sato", duration: "3:22" },
          { id: "l4c2", title: "Wet Pavement", artist: "M. Adeyemi", duration: "4:01" },
          { id: "l4c3", title: "Number 19", artist: "Lena Marsh", duration: "2:48" },
          { id: "l4c4", title: "Kitchen Lamp", artist: "Ivo Petrov", duration: "3:58" },
        ],
      },
    ],
  },
  mail: [
    {
      id: "l4-mail-okafor",
      from: "Dr. Okafor (Riverside Herbarium)",
      subject: "Herbarium transfer",
      time: "17:26",
      preview: "Bring the ledger itself, not scans. The reading room opens at 08:30...",
      evidenceId: "l4-mail",
      body: [
        "Noor,",
        "The reading room is open from 08:30 tomorrow. Bring the 1898 ledger itself, not scans. We can verify the binding and issue a public custody record before 09:30.",
        "Halden Estates has offered to 'archive' the volume privately. Do not give it to them. Their sale contract excludes all archive material from council custody.",
        "— K. Okafor",
      ],
    },
    {
      id: "l4-mail-halden",
      from: "Halden Estates",
      subject: "A private offer for the seed ledger",
      time: "15:02",
      preview: "We would be pleased to keep the ledger in our family collection...",
      body: [
        "Dear Ms. Haddad,",
        "We understand you have taken an interest in the glasshouse ledger. Our client would pay a finder's fee for its return, with no questions about how it left the building.",
        "— Halden Estates Acquisitions",
      ],
    },
    {
      id: "l4-mail-council",
      from: "Council Estates Office",
      subject: "Glasshouse site access",
      time: "Yesterday",
      preview: "Contractors will hold keys from 19:30 on Wednesday...",
      body: [
        "Site notice: contractors will hold keys from 19:30 on Wednesday. All personal items must be removed from the potting room before then.",
      ],
    },
  ],
  maps: [
    {
      id: "l4-pin-glasshouse",
      name: "Municipal Glasshouse — East Gate",
      coordinates: "51.4771° N, 0.1842° W",
      category: "Recovered Phone",
      note: "Phone found beside the east gate at 20:10.",
    },
    {
      id: "l4-pin-herbarium",
      name: "Riverside Herbarium",
      coordinates: "51.4796° N, 0.1798° W",
      category: "Safe Transfer",
      note: "Dr. Okafor's reading room in the East Wing. Opens 08:30.",
    },
  ],
  files: [
    {
      id: "l4-file-inventory",
      filename: "glasshouse_inventory.pdf",
      size: "356 KB",
      modifiedAt: "Today, 17:05",
      summary: "Valuation and sale schedule for the municipal glasshouse archive.",
      evidenceId: "l4-files",
      excerpt: [
        "MUNICIPAL GLASSHOUSE — ARCHIVE INVENTORY (DRAFT)",
        "Item 14: Seed ledger, 1898, illustrated. Insurance value: £48,000.",
        "Note: The sale contract with Halden Estates excludes all archive material from council custody. Removal before completion is prohibited.",
      ],
    },
    {
      id: "l4-file-illustrations",
      filename: "fern_plate_proofs.pdf",
      size: "1.8 MB",
      modifiedAt: "Tuesday, 11:30",
      summary: "Proof sheets for the glasshouse illustration series.",
      excerpt: ["Plates 1–12 approved for print.", "Cover plate held pending archive access."],
    },
  ],
  reviewSummary: [
    {
      source: "Messages (Tessa)",
      fact: "Noor told Tessa she moved the 1898 ledger to the dry cistern under Bench 12, asked her not to post scans yet, and left her phone at the east gate so the council could not track her to the cistern.",
    },
    {
      source: "Note (Bench 12)",
      fact: "Noor wrote that the ledger is wrapped in oilcloth in the cistern under Bench 12, that Dr. Okafor should be called if she does not ring by 21:00, and that nothing should go to Halden Estates.",
    },
    {
      source: "Photo (Brass tag — Cistern key)",
      fact: "Noor photographed a brass key tagged 'BENCH 12 — DRY CISTERN' in her jacket pocket.",
    },
    {
      source: "Mail (Dr. Okafor)",
      fact: "Dr. Okafor asked Noor to bring the original ledger, not scans, to the Riverside Herbarium reading room before 09:30. Halden Estates had offered to archive it privately.",
    },
  ],
  reviewPrompt: "Tessa is at the gate and Dr. Okafor is expecting word. What do you send?",
  endings: {
    A: {
      id: "A",
      choiceLabel:
        "Tell Tessa where the ledger is hidden and ask her to bring it to the Herbarium tonight.",
      heading: "The ledger changes hands",
      paragraphs: [
        "You send Tessa the cistern location, the bench number, and Dr. Okafor's instructions. She reaches the glasshouse at 20:50 and lifts the oilcloth bundle out of the dry cistern before the council van returns.",
        "The original ledger is on the Herbarium reading room table at 08:15 the next morning. Dr. Okafor issues a public custody record, and Halden Estates drops its private offer.",
        "The council opens a trespass inquiry into Tessa's entry after hours. Noor returns at dawn to find the cistern empty and the glasshouse gates chained. She is relieved the ledger is safe, but she never wanted Tessa to take that risk for her.",
      ],
    },
    B: {
      id: "B",
      choiceLabel:
        "Send Tessa only a limited reassurance that Noor has a plan, and leave the phone at the gatehouse.",
      heading: "A quiet morning",
      paragraphs: [
        "You reply to Tessa that Noor left her phone at the east gate, that she has a plan, and that the ledger is not in the potting room. You hand the phone to the gatehouse and reveal nothing about the cistern.",
        "Tessa goes home uneasy. The council van clears the potting room at 20:30 without finding the archive. At 21:20, Noor returns to the glasshouse, lifts the ledger from under Bench 12, and walks out with it under her coat.",
        "She delivers the ledger to Dr. Okafor herself the next week. The custody record is clean, but the delay gives Halden Estates time to question why the archive was never listed in the sale inventory.",
      ],
    },
  },
};

// Case 05 — The Quarry Tape
export const CASE_05: LevelConfig = {
  level: 5,
  caseCode: "Case 05",
  title: "The Quarry Tape",
  owner: "Elias Brandt",
  ownerRole: "Freelance Sound Recordist",
  statusTime: "19:47",
  statusDate: "Friday, Jun 14",
  carrierText: "QuarryNet",
  lockScreen: {
    passcode: "1700",
    hint: "Four digits. The quarry permit stops blasting at 17:00 on weekdays.",
    wallpaperClue: "Permit condition 7: blasting 09:00–17:00 weekdays only",
    notifications: [
      {
        id: "l5-n1",
        kind: "voicemail",
        app: "voicememos",
        time: "18:55",
        title: "Weighbridge — 18:55",
        detail: "0:34 · limiter still shows 4.1",
        meta: "Voice Memos",
      },
      {
        id: "l5-n2",
        kind: "message",
        app: "messages",
        time: "18:42",
        title: "Kestrel Site Office",
        detail: "Come to the office tomorrow and bring the original tape.",
        meta: "Messages",
      },
      {
        id: "l5-n3",
        kind: "calendar",
        app: "calendar",
        time: "18:30",
        title: "Weighbridge Limiter Check",
        detail: "18:30 – 19:30 · Kestrel Quarry, Weighbridge Booth",
        meta: "Calendar · Kestrel Quarry",
      },
      {
        id: "l5-n4",
        kind: "reminder",
        app: "reminders",
        time: "17:00",
        title: "Blast permit",
        detail: "Condition 7: blasting 09:00–17:00 weekdays only",
        meta: "Reminders",
      },
    ],
  },
  newspaper: {
    paperName: "THE NORTH COUNTY POST",
    dateLine: "VOL. LXXXVIII · NO. 166 · LATE COUNTY EDITION",
    headline:
      "QUARRY BLAST PERMIT UNDER REVIEW; SOUND RECORDIST'S PHONE FOUND AT WEIGHBRIDGE",
    subheadline:
      "Residents report fresh cracks after a late evening blast at Kestrel Quarry",
    byline: "By County Desk",
    columns: [
      "County inspectors will review the operating permit for Kestrel Quarry after residents reported a late evening blast on Wednesday. The permit allows blasting only on weekdays between 09:00 and 17:00.",
      "Tonight, a quarry weighbridge operator found an unlocked phone in the booth belonging to freelance sound recordist Elias Brandt. Mr. Brandt had been gathering evidence for a residents' group. His last known location is unclear.",
    ],
    policeNote:
      "ASSIGNMENT: Inspect all 9 apps on Elias Brandt's phone. Pin all 5 key clues with the Highlighter, link them into one unbroken chain, then decide what to send.",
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
      id: "l5-messages",
      title: "Site Office Offer",
      source: "Messages",
      snippet:
        "Quarry manager: hand over the original tape and the residents' complaint disappears. Your recording was after hours anyway.",
      kind: "index",
      defaultX: 8,
      defaultY: 10,
      isRequired: true,
    },
    {
      id: "l5-voicememos",
      title: "Weighbridge — 18:55",
      source: "Voice Memos",
      snippet:
        "Blast at 22:10. The limiter log at the weighbridge proves it. If anything happens, the original goes to the council inspector.",
      kind: "clipping",
      defaultX: 52,
      defaultY: 12,
      isRequired: true,
    },
    {
      id: "l5-files",
      title: "quarry_blast_log.csv",
      source: "Files",
      snippet:
        "Permit hours 09:00–17:00 weekdays. Log shows a 22:10 blast at four times the allowed vibration limit.",
      kind: "index",
      defaultX: 10,
      defaultY: 42,
      isRequired: true,
    },
    {
      id: "l5-mail",
      title: "Environment Office review",
      source: "Mail",
      snippet:
        "We can review the recording at 08:30 tomorrow. Only the original tape is accepted as evidence.",
      kind: "clipping",
      defaultX: 52,
      defaultY: 44,
      isRequired: true,
    },
    {
      id: "l5-notes",
      title: "Lock-up: 2704",
      source: "Notes",
      snippet:
        "Original tape in the blue flight case, top shelf, unit 3, Kestrel Self Storage. Code 2704. Tell the inspector, not the quarry office.",
      kind: "sticky",
      defaultX: 28,
      defaultY: 70,
      isRequired: true,
    },
  ],
  requiredEvidenceIds: [
    "l5-messages",
    "l5-voicememos",
    "l5-files",
    "l5-mail",
    "l5-notes",
  ],
  hints: [
    "With the Highlighter tool, open Messages -> Kestrel Site Office and pin the manager's offer.",
    "Open Voice Memos -> 'Weighbridge — 18:55' and pin the recording.",
    "Open Files -> 'quarry_blast_log.csv' and pin the blast log.",
    "Open Mail -> County Environment Office and pin the review email.",
    "Open Notes -> 'Lock-up' and pin the storage unit and code.",
  ],
  messages: [
    {
      id: "mara",
      contact: "Mara Chen",
      role: "Residents' Group",
      unread: true,
      messages: [
        {
          id: "l5m1",
          sender: "Mara",
          time: "18:12",
          text: "The council says the quarry only blasted at 15:00 on Wednesday. My kitchen wall says otherwise.",
        },
        {
          id: "l5m2",
          sender: "Elias",
          time: "18:20",
          isOwner: true,
          text: "I was on the ridge with the recorder. I have the whole thing. Checking the weighbridge limiter next.",
        },
        {
          id: "l5m3",
          sender: "Mara",
          time: "19:40",
          text: "Someone from the quarry office was asking about you at the shop. Be careful.",
        },
      ],
    },
    {
      id: "site-office",
      contact: "Kestrel Site Office",
      role: "Quarry Management",
      unread: true,
      evidenceId: "l5-messages",
      messages: [
        {
          id: "l5s1",
          sender: "Site Office",
          time: "19:05",
          text: "Mr. Brandt, we know you were recording on the ridge on Wednesday evening. Come to the office tomorrow and bring the original tape.",
        },
        {
          id: "l5s2",
          sender: "Elias",
          time: "19:10",
          isOwner: true,
          text: "The blast was at 22:10. Your permit stops at 17:00. I'm not handing anything over.",
        },
        {
          id: "l5s3",
          sender: "Site Office",
          time: "19:18",
          text: "Hand over the original tape and the residents' complaint disappears. Keep it, and our lawyers will say you edited it. Your choice.",
        },
      ],
    },
    {
      id: "tomas",
      contact: "Tomas",
      role: "Brother",
      messages: [
        {
          id: "l5t1",
          sender: "Tomas",
          time: "18:40",
          text: "Unit 3 is paid up. You still have the spare key for the lock-up?",
        },
        {
          id: "l5t2",
          sender: "Elias",
          time: "18:44",
          isOwner: true,
          text: "Yes. I'll drop the blue case there before dark.",
        },
      ],
    },
  ],
  notes: [
    {
      id: "l5-note-lockup",
      title: "Lock-up",
      updatedAt: "Today, 19:25",
      evidenceId: "l5-notes",
      body: [
        "Original tape is in the blue flight case, top shelf, unit 3 at Kestrel Self Storage. Gate and unit code: 2704.",
        "If the quarry office or the police ask, tell the County Environment Office inspector, not the quarry. They will try to call it a copy.",
        "Keeping the phone on me lets them trace me through the weighbridge network. Leaving it in the booth.",
      ],
    },
    {
      id: "l5-note-permit",
      title: "Permit notes",
      updatedAt: "Wednesday, 21:00",
      body: [
        "Kestrel Quarry permit condition 7: no blasting after 17:00 on weekdays.",
        "Condition 9: vibration readings must be logged at the weighbridge.",
        "Residents' complaint meeting is Monday at 18:00.",
      ],
    },
    {
      id: "l5-note-kit",
      title: "Recording kit",
      updatedAt: "Tuesday, 10:30",
      body: [
        "Two matched condenser mics",
        "Backup battery pack",
        "Blue flight case, foam insert",
      ],
    },
  ],
  photos: [
    {
      id: "l5-photo-weighbridge",
      image: "/images/photos/l5-photo-weighbridge.jpg",
      title: "Weighbridge limiter",
      takenAt: "Today, 18:38",
      caption: "Evening reading: 4.1 mm/s. Permit limit is 1.0.",
      altText:
        "Photograph of a glowing instrument display panel mounted on a dark concrete wall at night.",
      graphicKind: "quarry-panel",
    },
    {
      id: "l5-photo-wall",
      image: "/images/photos/l5-photo-wall.jpg",
      title: "Crack above the Chen kitchen sink",
      takenAt: "Wednesday, 22:26",
      caption: "New crack after the 22:10 blast.",
      altText:
        "Photograph of a stainless steel kitchen sink beneath a pale tiled wall in dim warm light.",
      graphicKind: "wall-crack",
    },
    {
      id: "l5-photo-case",
      image: "/images/photos/l5-photo-case.jpg",
      title: "Blue flight case",
      takenAt: "Today, 18:50",
      caption: "Tape inside, ready for the lock-up.",
      altText:
        "Photograph of a dim blue-lit workshop bench with a closed case and small tools under a single hanging lamp.",
      graphicKind: "flight-case",
    },
  ],
  calendar: [
    {
      id: "l5-cal-1",
      dateLabel: "Friday, Jun 14",
      timeRange: "18:30 - 19:30",
      title: "Weighbridge Limiter Check",
      location: "Kestrel Quarry, Weighbridge Booth",
      note: "Photograph the evening reading and check Wednesday's data log.",
    },
    {
      id: "l5-cal-2",
      dateLabel: "Saturday, Jun 15",
      timeRange: "08:30 - 09:15",
      title: "Environment Office Review",
      location: "North County Environment Office",
      note: "Bring the original tape. Copies are not accepted as evidence.",
    },
    {
      id: "l5-cal-3",
      dateLabel: "Monday, Jun 17",
      timeRange: "18:00 - 19:00",
      title: "Residents' Group Meeting",
      location: "Kestrel Village Hall",
      note: "Mara will present the blast evidence to the parish council.",
    },
  ],
  music: {
    title: "Field Notes / Ridge Wind",
    cover: "/images/music/l5-main.jpg",
    subtitle: "4 tracks, saved offline",
    tracks: [
      { id: "l5t1", title: "Ridge Wind", artist: "Owen Vale", duration: "3:44" },
      { id: "l5t2", title: "County Road 9", artist: "The Quarry Lights", duration: "4:06" },
      { id: "l5t3", title: "Low Cloud", artist: "Owen Vale", duration: "2:58" },
      { id: "l5t4", title: "Drive Home Slow", artist: "J. Mercer", duration: "4:12" },
    ],
    playlists: [
      {
        id: "l5-list-2",
        cover: "/images/music/l5-list-2.jpg",
        title: "Workbench Radio",
        subtitle: "4 tracks, saved offline",
        tracks: [
          { id: "l5b1", title: "Solder Smoke", artist: "J. Mercer", duration: "3:20" },
          { id: "l5b2", title: "Reel to Reel", artist: "Owen Vale", duration: "4:24" },
          { id: "l5b3", title: "Blue Case", artist: "The Quarry Lights", duration: "3:02" },
          { id: "l5b4", title: "Static Hour", artist: "M. Holm", duration: "3:51" },
        ],
      },
      {
        id: "l5-list-3",
        cover: "/images/music/l5-list-3.jpg",
        title: "Village Hall",
        subtitle: "4 tracks, saved offline",
        tracks: [
          { id: "l5c1", title: "Monday Meeting", artist: "The Quarry Lights", duration: "3:15" },
          { id: "l5c2", title: "Tea Urn", artist: "M. Holm", duration: "2:46" },
          { id: "l5c3", title: "Chair's Address", artist: "J. Mercer", duration: "4:02" },
          { id: "l5c4", title: "Walk to the Bus", artist: "Owen Vale", duration: "3:38" },
        ],
      },
    ],
  },
  mail: [
    {
      id: "l5-mail-env",
      from: "County Environment Office",
      subject: "Kestrel Quarry recording review",
      time: "17:48",
      preview: "We can review the recording at 08:30 tomorrow. Only the original tape is accepted...",
      evidenceId: "l5-mail",
      body: [
        "Mr. Brandt,",
        "We can review your recording at 08:30 tomorrow at the North County Environment Office. Only the original tape and the weighbridge limiter log are accepted as evidence. Digital copies can be challenged.",
        "If the 22:10 reading is confirmed, the office can issue an interim stop order the same morning.",
        "— Inspector R. Adeyemi",
      ],
    },
    {
      id: "l5-mail-quarry",
      from: "Kestrel Quarry Legal",
      subject: "Without prejudice — recording",
      time: "16:10",
      preview: "Our client is willing to make a donation to the residents' fund...",
      body: [
        "Dear Mr. Brandt,",
        "Our client is willing to make a donation to the residents' fund in exchange for the original recording and your written confirmation that no after-hours blast took place.",
        "This offer expires at noon tomorrow.",
      ],
    },
    {
      id: "l5-mail-mara",
      from: "Mara Chen",
      subject: "Monday's meeting",
      time: "Yesterday",
      preview: "I've added you to the agenda. Can you bring the recording?",
      body: [
        "Elias,",
        "I've added you to the agenda for Monday's residents' meeting. Can you bring the recording and the limiter reading? The parish council will be there.",
        "— Mara",
      ],
    },
  ],
  maps: [
    {
      id: "l5-pin-quarry",
      name: "Kestrel Quarry — Weighbridge Booth",
      coordinates: "53.2146° N, 1.8120° W",
      category: "Recovered Phone",
      note: "Phone found in the weighbridge booth. Limiter panel inside.",
    },
    {
      id: "l5-pin-storage",
      name: "Kestrel Self Storage — Unit 3",
      coordinates: "53.2192° N, 1.8044° W",
      category: "Evidence Lock-up",
      note: "Blue flight case on the top shelf. Code 2704.",
    },
    {
      id: "l5-pin-office",
      name: "North County Environment Office",
      coordinates: "53.2078° N, 1.8235° W",
      category: "Inspector",
      note: "Inspector Adeyemi's office. Original tape review at 08:30.",
    },
  ],
  voicememos: [
    {
      id: "l5-vm-weighbridge",
      title: "Weighbridge — 18:55",
      recordedAt: "Today, 18:55",
      duration: "0:34",
      evidenceId: "l5-voicememos",
      segments: [
        {
          timestamp: "00:00",
          speaker: "Elias",
          text: "18:55, inside the weighbridge booth. The limiter panel still shows 4.1 from Wednesday night.",
        },
        {
          timestamp: "00:11",
          speaker: "Elias",
          text: "The blast was at 22:10. The site office called and asked for the original tape. I said no.",
        },
        {
          timestamp: "00:24",
          speaker: "Elias",
          text: "If anything happens to me, the original goes to the council inspector. The copies stay with me until it is logged.",
        },
      ],
    },
    {
      id: "l5-vm-rain",
      title: "Ridge ambience test",
      recordedAt: "Today, 18:05",
      duration: "0:12",
      segments: [
        {
          timestamp: "00:00",
          speaker: "Ambient",
          text: "Wind across the microphone grille, followed by a distant engine.",
        },
      ],
    },
  ],
  files: [
    {
      id: "l5-file-log",
      filename: "quarry_blast_log.csv",
      size: "18 KB",
      modifiedAt: "Today, 18:42",
      summary: "Weighbridge vibration limiter export for Wednesday evening.",
      evidenceId: "l5-files",
      excerpt: [
        "KESTREL QUARRY — WEIGHBRIDGE LIMITER LOG",
        "Wed 21:58 — vibration 1.0 mm/s — within limit",
        "Wed 22:10 — vibration 4.1 mm/s — BLAST EVENT — PERMIT LIMIT 1.0",
        "Permit condition 7: no blasting after 17:00 on weekdays.",
      ],
    },
    {
      id: "l5-file-permit",
      filename: "kestrel_permit_conditions.pdf",
      size: "204 KB",
      modifiedAt: "Tuesday, 09:20",
      summary: "County operating permit extract for Kestrel Quarry.",
      excerpt: [
        "Condition 7: Blasting is permitted Monday to Friday, 09:00 to 17:00 only.",
        "Condition 9: Vibration readings must be recorded at the weighbridge and kept for 24 months.",
      ],
    },
    {
      id: "l5-file-receipt",
      filename: "storage_rental_receipt.pdf",
      size: "64 KB",
      modifiedAt: "Today, 18:46",
      summary: "Kestrel Self Storage rental receipt, unit 3.",
      excerpt: [
        "Unit 3 — paid through 31 July.",
        "Access code: 2704 (gate and unit).",
      ],
    },
  ],
  reviewSummary: [
    {
      source: "Messages (Kestrel Site Office)",
      fact: "The quarry's site office offered to make the residents' complaint disappear if Elias handed over the original tape, and threatened to call it edited if he refused.",
    },
    {
      source: "Voice Memo (Weighbridge — 18:55)",
      fact: "Elias recorded that the limiter still showed 4.1 after Wednesday's 22:10 blast, and that the original tape should go to the council inspector if anything happened to him.",
    },
    {
      source: "Files (quarry_blast_log.csv)",
      fact: "The weighbridge log records a blast at 22:10 on Wednesday at 4.1 mm/s, four times the 1.0 permit limit. The permit allows blasting only until 17:00 on weekdays.",
    },
    {
      source: "Mail (County Environment Office)",
      fact: "Inspector Adeyemi offered to review the recording at 08:30 tomorrow and said only the original tape and limiter log are accepted as evidence.",
    },
    {
      source: "Note (Lock-up)",
      fact: "Elias wrote that the original tape is in the blue flight case, top shelf, unit 3 at Kestrel Self Storage, code 2704, and that the inspector should be told, not the quarry office.",
    },
  ],
  reviewPrompt: "Mara and Inspector Adeyemi are both waiting. What do you send?",
  endings: {
    A: {
      id: "A",
      choiceLabel:
        "Send Inspector Adeyemi every detail: the lock-up code, the limiter log, and the site office messages.",
      heading: "Stop order",
      paragraphs: [
        "You forward all five clues to Inspector Adeyemi. At 07:40 the next morning she collects the blue flight case from unit 3 with a county evidence seal and logs the original tape.",
        "At 09:05 the Environment Office issues an interim stop order on blasting at Kestrel Quarry. Mara phones every resident on her list with the news.",
        "The quarry's lawyers argue that the recording and log passed through too many hands before they were sealed. The stop order holds, but the full permit hearing is delayed for months while the chain of custody is examined.",
      ],
    },
    B: {
      id: "B",
      choiceLabel:
        "Message Mara only: tell her Elias is safe, the tape is secure, and ask her to wait for his call.",
      heading: "The original, sealed in time",
      paragraphs: [
        "You send Mara a short message: Elias left his phone at the weighbridge, he is safe, and the original tape is locked away. You do not reveal the unit or the code. You leave the phone with the gatehouse.",
        "Mara keeps the residents' meeting calm on Monday. The quarry keeps operating for another two weeks, and the site office assumes the recording has been lost.",
        "On Tuesday, Elias walks into the Environment Office with the sealed flight case and the weighbridge log. The chain of custody is unbroken, and the stop order that follows is harder for the quarry to challenge. Mara is left to explain the delay to residents who had waited all month.",
      ],
    },
  },
};
