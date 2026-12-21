import { LEVELS, LevelNumber } from "@/data/levelsData";

export type GamePhase = "intro" | "phone" | "review" | "ending";
export type EndingChoice = "A" | "B" | null;

export interface LevelProgress {
  phase: GamePhase;
  discoveredEvidence: string[];
  endingChoice: EndingChoice;
  elapsedSeconds: number;
  appsOpenedCount: number;
  hintsUsedCount: number;
  completed: boolean;
}

export interface MultiLevelGameState {
  currentLevel: LevelNumber;
  levels: Record<LevelNumber, LevelProgress>;
}

export const STORAGE_KEY = "after-the-tone-multilevel-v2";

export function createEmptyLevelProgress(): LevelProgress {
  return {
    phase: "intro",
    discoveredEvidence: [],
    endingChoice: null,
    elapsedSeconds: 0,
    appsOpenedCount: 0,
    hintsUsedCount: 0,
    completed: false,
  };
}

export const INITIAL_GAME_STATE: MultiLevelGameState = {
  currentLevel: 1,
  levels: {
    1: createEmptyLevelProgress(),
    2: createEmptyLevelProgress(),
    3: createEmptyLevelProgress(),
  },
};

export function hasAllEvidenceForLevel(
  level: LevelNumber,
  discovered: string[]
): boolean {
  const required = LEVELS[level].requiredEvidenceIds;
  return required.every((id) => discovered.includes(id));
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

    const parsed = JSON.parse(raw) as Partial<MultiLevelGameState>;
    const currentLevel: LevelNumber =
      parsed.currentLevel === 1 ||
      parsed.currentLevel === 2 ||
      parsed.currentLevel === 3
        ? parsed.currentLevel
        : 1;

    const sanitizeLevel = (lvl: LevelNumber): LevelProgress => {
      const rawLvl = parsed.levels?.[lvl];
      if (!rawLvl) return createEmptyLevelProgress();

      const validPhase: GamePhase =
        rawLvl.phase === "intro" ||
        rawLvl.phase === "phone" ||
        rawLvl.phase === "review" ||
        rawLvl.phase === "ending"
          ? rawLvl.phase
          : "intro";

      const allowedIds = LEVELS[lvl].requiredEvidenceIds;
      const validEvidence = Array.isArray(rawLvl.discoveredEvidence)
        ? Array.from(
            new Set(
              rawLvl.discoveredEvidence.filter((id): id is string =>
                allowedIds.includes(id)
              )
            )
          )
        : [];

      const validChoice: EndingChoice =
        rawLvl.endingChoice === "A" || rawLvl.endingChoice === "B"
          ? rawLvl.endingChoice
          : null;

      return {
        phase: validPhase,
        discoveredEvidence: validEvidence,
        endingChoice: validChoice,
        elapsedSeconds:
          typeof rawLvl.elapsedSeconds === "number" &&
          rawLvl.elapsedSeconds >= 0
            ? rawLvl.elapsedSeconds
            : 0,
        appsOpenedCount:
          typeof rawLvl.appsOpenedCount === "number" &&
          rawLvl.appsOpenedCount >= 0
            ? rawLvl.appsOpenedCount
            : 0,
        hintsUsedCount:
          typeof rawLvl.hintsUsedCount === "number" &&
          rawLvl.hintsUsedCount >= 0
            ? rawLvl.hintsUsedCount
            : 0,
        completed: Boolean(rawLvl.completed),
      };
    };

    return {
      state: {
        currentLevel,
        levels: {
          1: sanitizeLevel(1),
          2: sanitizeLevel(2),
          3: sanitizeLevel(3),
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
