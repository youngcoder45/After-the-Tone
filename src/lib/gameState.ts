import {
  LEVELS,
  LEVEL_NUMBERS,
  LevelNumber,
  getClueCatalog,
} from "@/data/levelsData";

export type GamePhase = "intro" | "phone" | "review" | "ending";
export type EndingChoice = "A" | "B" | null;

export interface PinConnection {
  from: string;
  to: string;
}

export interface PinPosition {
  x: number;
  y: number;
}

export interface LevelProgress {
  phase: GamePhase;
  phoneUnlocked: boolean;
  pinAttempts: number;
  discoveredEvidence: string[];
  pinConnections: PinConnection[];
  pinPositions: Record<string, PinPosition>;
  endingChoice: EndingChoice;
  elapsedSeconds: number;
  openedApps: string[];
  hintsUsedCount: number;
  completed: boolean;
  scratchpad: string;
}

export interface MultiLevelGameState {
  currentLevel: LevelNumber;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  levels: Record<LevelNumber, LevelProgress>;
}

export const DEFAULT_MUSIC_VOLUME = 0.35;
export const DEFAULT_SFX_VOLUME = 0.8;

export const STORAGE_KEY = "after-the-tone-pinboard-v3";

export function createEmptyLevelProgress(): LevelProgress {
  return {
    phase: "intro",
    phoneUnlocked: false,
    pinAttempts: 0,
    discoveredEvidence: [],
    pinConnections: [],
    pinPositions: {},
    endingChoice: null,
    elapsedSeconds: 0,
    openedApps: [],
    hintsUsedCount: 0,
    completed: false,
    scratchpad: "",
  };
}

export const INITIAL_GAME_STATE: MultiLevelGameState = {
  currentLevel: 1,
  musicEnabled: true,
  sfxEnabled: true,
  musicVolume: DEFAULT_MUSIC_VOLUME,
  sfxVolume: DEFAULT_SFX_VOLUME,
  levels: {
    1: createEmptyLevelProgress(),
    2: createEmptyLevelProgress(),
    3: createEmptyLevelProgress(),
    4: createEmptyLevelProgress(),
    5: createEmptyLevelProgress(),
  },
};

export function hasAllEvidenceForLevel(
  level: LevelNumber,
  discovered: string[]
): boolean {
  const required = LEVELS[level].requiredEvidenceIds;
  return required.every((id) => discovered.includes(id));
}

// Review unlocks only when all key clues are pinned and they form one
// unbroken chain of Red Marker lines. Any order is allowed, but no group of
// key clues may be left separate from the rest.
export function isReviewReadyForLevel(
  level: LevelNumber,
  discovered: string[],
  connections: PinConnection[]
): boolean {
  if (!hasAllEvidenceForLevel(level, discovered)) return false;
  const required = LEVELS[level].requiredEvidenceIds;
  if (required.length <= 1) return true;

  const requiredSet = new Set(required);
  const neighbors = new Map<string, string[]>();
  required.forEach((id) => neighbors.set(id, []));

  connections.forEach((conn) => {
    if (
      !requiredSet.has(conn.from) ||
      !requiredSet.has(conn.to) ||
      conn.from === conn.to
    ) {
      return;
    }
    neighbors.get(conn.from)!.push(conn.to);
    neighbors.get(conn.to)!.push(conn.from);
  });

  // Walk the chain from the first key clue. Every key clue must be reached.
  const visited = new Set<string>([required[0]]);
  const queue: string[] = [required[0]];
  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const next of neighbors.get(current) ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  return required.every((id) => visited.has(id));
}

export function addEvidence(discovered: string[], evidenceId: string): string[] {
  if (discovered.includes(evidenceId)) {
    return discovered;
  }
  return [...discovered, evidenceId];
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function loadSavedState(): {
  state: MultiLevelGameState;
  storageAvailable: boolean;
} {
  if (typeof window === "undefined") {
    return { state: INITIAL_GAME_STATE, storageAvailable: true };
  }

  try {
    const testKey = "__after_the_tone_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: INITIAL_GAME_STATE, storageAvailable: true };
    }

    const parsed = JSON.parse(raw) as Partial<MultiLevelGameState> & {
      soundEnabled?: unknown;
    };
    const currentLevel: LevelNumber = LEVEL_NUMBERS.includes(
      parsed.currentLevel as LevelNumber
    )
      ? (parsed.currentLevel as LevelNumber)
      : 1;

    const sanitizeLevel = (lvl: LevelNumber): LevelProgress => {
      const rawLvl = parsed.levels?.[lvl] as
        | (Partial<LevelProgress> & { appsOpenedCount?: unknown })
        | undefined;
      if (!rawLvl) return createEmptyLevelProgress();

      const validPhase: GamePhase =
        rawLvl.phase === "intro" ||
        rawLvl.phase === "phone" ||
        rawLvl.phase === "review" ||
        rawLvl.phase === "ending"
          ? rawLvl.phase
          : "intro";

      const allowedIds = getClueCatalog(LEVELS[lvl]).map((p) => p.id);
      const validEvidence = Array.isArray(rawLvl.discoveredEvidence)
        ? Array.from(
            new Set(
              rawLvl.discoveredEvidence.filter((id): id is string =>
                allowedIds.includes(id)
              )
            )
          )
        : [];

      const validConnections = Array.isArray(rawLvl.pinConnections)
        ? rawLvl.pinConnections.filter(
            (c): c is PinConnection =>
              typeof c?.from === "string" &&
              typeof c?.to === "string" &&
              allowedIds.includes(c.from) &&
              allowedIds.includes(c.to) &&
              c.from !== c.to
          )
        : [];

      const validPositions: Record<string, PinPosition> =
        rawLvl.pinPositions && typeof rawLvl.pinPositions === "object"
          ? rawLvl.pinPositions
          : {};

      const validChoice: EndingChoice =
        rawLvl.endingChoice === "A" || rawLvl.endingChoice === "B"
          ? rawLvl.endingChoice
          : null;

      // An ending phase without a saved choice would render a blank stage.
      const safePhase: GamePhase =
        validPhase === "ending" && !validChoice ? "phone" : validPhase;

      // Older saves had no lock screen. Any case past the intro was already
      // unlocked, so keep those players moving instead of locking them out.
      const legacyUnlocked = validPhase !== "intro";
      const phoneUnlocked =
        safePhase === "review" || safePhase === "ending"
          ? true
          : typeof rawLvl.phoneUnlocked === "boolean"
          ? rawLvl.phoneUnlocked
          : legacyUnlocked;

      const allowedApps = LEVELS[lvl].apps;
      const validOpenedApps = Array.isArray(rawLvl.openedApps)
        ? Array.from(
            new Set(
              rawLvl.openedApps.filter(
                (id): id is string =>
                  typeof id === "string" &&
                  (allowedApps as readonly string[]).includes(id)
              )
            )
          )
        : [];

      return {
        phase: safePhase,
        phoneUnlocked,
        pinAttempts:
          typeof rawLvl.pinAttempts === "number" && rawLvl.pinAttempts >= 0
            ? Math.floor(rawLvl.pinAttempts)
            : 0,
        discoveredEvidence: validEvidence,
        pinConnections: validConnections,
        pinPositions: validPositions,
        endingChoice: validChoice,
        elapsedSeconds:
          typeof rawLvl.elapsedSeconds === "number" &&
          rawLvl.elapsedSeconds >= 0
            ? rawLvl.elapsedSeconds
            : 0,
        openedApps: validOpenedApps,
        hintsUsedCount:
          typeof rawLvl.hintsUsedCount === "number" &&
          rawLvl.hintsUsedCount >= 0
            ? rawLvl.hintsUsedCount
            : 0,
        completed: Boolean(rawLvl.completed),
        scratchpad:
          typeof rawLvl.scratchpad === "string" ? rawLvl.scratchpad : "",
      };
    };

    const legacySoundEnabled =
      typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true;
    const clampVolume = (value: unknown, fallback: number): number => {
      if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
      return Math.max(0, Math.min(1, value));
    };

    return {
      state: {
        currentLevel,
        musicEnabled:
          typeof parsed.musicEnabled === "boolean"
            ? parsed.musicEnabled
            : legacySoundEnabled,
        sfxEnabled:
          typeof parsed.sfxEnabled === "boolean"
            ? parsed.sfxEnabled
            : legacySoundEnabled,
        musicVolume: clampVolume(parsed.musicVolume, DEFAULT_MUSIC_VOLUME),
        sfxVolume: clampVolume(parsed.sfxVolume, DEFAULT_SFX_VOLUME),
        levels: {
          1: sanitizeLevel(1),
          2: sanitizeLevel(2),
          3: sanitizeLevel(3),
          4: sanitizeLevel(4),
          5: sanitizeLevel(5),
        },
      },
      storageAvailable: true,
    };
  } catch {
    return { state: INITIAL_GAME_STATE, storageAvailable: false };
  }
}

export function saveGameState(state: MultiLevelGameState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearGameState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
