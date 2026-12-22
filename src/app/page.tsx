"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LEVELS,
  LEVEL_NUMBERS,
  LevelNumber,
  ToolMode,
} from "@/data/levelsData";
import {
  INITIAL_GAME_STATE,
  MultiLevelGameState,
  PinPosition,
  addEvidence,
  clearGameState,
  createEmptyLevelProgress,
  formatDuration,
  isReviewReadyForLevel,
  loadSavedState,
  saveGameState,
} from "@/lib/gameState";
import {
  playDenySound,
  playPageTurnSound,
  playPinSound,
  playTapSound,
  playUnlockSound,
  setAmbientMusicVolume,
  startAmbientMusic,
  stopAmbientMusic,
  unlockAmbientMusic,
} from "@/lib/soundEffects";
import { GameHome, HomeCaseSummary } from "@/components/GameHome";
import { NewspaperIntro } from "@/components/NewspaperIntro";
import { Pinboard } from "@/components/Pinboard";
import { PhoneShell } from "@/components/PhoneShell";
import { EndingScreen, ReviewScreen } from "@/components/StoryScreens";
import { HintWidget } from "@/components/HintWidget";

const DUST_MOTES = Array.from({ length: 14 }, (_, idx) => ({
  left: `${(idx * 7.3 + 4) % 96}%`,
  top: `${(idx * 13.7 + 12) % 88}%`,
  size: idx % 3 === 0 ? 3 : 2,
  delay: `${(idx * 1.9) % 14}s`,
  duration: `${16 + (idx % 5) * 4}s`,
}));

export default function HomePage() {
  const [state, setState] = useState<MultiLevelGameState>(INITIAL_GAME_STATE);
  const [toolMode, setToolMode] = useState<ToolMode>("cursor");
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const [screen, setScreen] = useState<"home" | "game">("home");
  const stateRef = useRef(state);

  useEffect(() => {
    const { state: loaded, storageAvailable: available } = loadSavedState();
    setState(loaded);
    stateRef.current = loaded;
    setStorageAvailable(available);
    setHydrated(true);
  }, []);

  // Ref only: no re-render, no re-running effects.
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Ambient music starts on the first user gesture because browsers block
  // audio until then. Music has its own toggle and volume control.
  useEffect(() => {
    if (!hydrated) return;
    if (!state.musicEnabled) {
      stopAmbientMusic();
      return;
    }
    setAmbientMusicVolume(state.musicVolume);
    const handleGesture = () =>
      unlockAmbientMusic(true, state.musicVolume);
    window.addEventListener("pointerdown", handleGesture, { once: true });
    window.addEventListener("keydown", handleGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", handleGesture);
      window.removeEventListener("keydown", handleGesture);
    };
  }, [hydrated, state.musicEnabled, state.musicVolume]);

  // Global tap feedback: every button, clickable clue card, link, or slider
  // gives a soft tactile click when interaction sounds are enabled.
  useEffect(() => {
    if (!hydrated) return;
    const handleClick = (event: MouseEvent) => {
      if (!state.sfxEnabled || state.sfxVolume <= 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const control = target.closest<HTMLElement>(
        'button, [role="button"], a[href], input[type="range"], input[type="checkbox"]'
      );
      if (!control) return;
      if (
        control.hasAttribute("disabled") ||
        control.getAttribute("aria-disabled") === "true" ||
        control.dataset.sound === "none"
      ) {
        return;
      }
      playTapSound(true, state.sfxVolume);
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [hydrated, state.sfxEnabled, state.sfxVolume]);

  // Flush progress when the tab closes or is hidden.
  useEffect(() => {
    const flush = () => {
      saveGameState(stateRef.current);
    };
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const activeLevel = state.currentLevel;
  const levelConfig = LEVELS[activeLevel];
  const levelProgress = state.levels[activeLevel];

  // The case clock only runs while the phone is in the player's hands.
  useEffect(() => {
    if (!hydrated || screen !== "game" || levelProgress.phase !== "phone") {
      return;
    }

    const interval = window.setInterval(() => {
      setState((prev) => {
        const lvl = prev.currentLevel;
        const curr = prev.levels[lvl];
        if (curr.phase !== "phone") {
          return prev;
        }
        return {
          ...prev,
          levels: {
            ...prev.levels,
            [lvl]: {
              ...curr,
              elapsedSeconds: curr.elapsedSeconds + 1,
            },
          },
        };
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hydrated, screen, levelProgress.phase]);

  // Periodic autosave. A single interval that fires every 5 seconds; each
  // tick compares the current 5-second bucket against the last one it saw and
  // only writes to localStorage when the bucket changes. The effect itself
  // depends on the active case, not on the ticking timer, so it is set up
  // once per case instead of restarting every second.
  const lastAutosaveBucketRef = useRef<string>("");
  useEffect(() => {
    if (!hydrated) return;
    const interval = window.setInterval(() => {
      const now = stateRef.current;
      const lvl = now.currentLevel;
      const progress = now.levels[lvl];
      if (progress.elapsedSeconds <= 0) return;
      const bucket = `${lvl}:${Math.floor(progress.elapsedSeconds / 5)}`;
      if (lastAutosaveBucketRef.current === bucket) return;
      lastAutosaveBucketRef.current = bucket;
      const saved = saveGameState(now);
      if (!saved) {
        setStorageAvailable(false);
      }
    }, 5000);
    return () => window.clearInterval(interval);
  }, [hydrated, activeLevel]);

  const persistState = (next: MultiLevelGameState) => {
    stateRef.current = next;
    setState(next);
    // Flush to storage instantly only on transitions where losing the most
    // recent state would actually matter (case switch, ending choice, reset,
    // level start). Everything else is covered by the 5-second autosave.
    const levelChanged = next.currentLevel !== state.currentLevel;
    const phaseChanged =
      next.levels[next.currentLevel].phase !==
      state.levels[state.currentLevel].phase;
    if (levelChanged || phaseChanged) {
      const saved = saveGameState(next);
      if (!saved) {
        setStorageAvailable(false);
      }
    }
  };

  const handleSelectLevel = (lvl: LevelNumber) => {
    setToolMode("cursor");
    persistState({
      ...state,
      currentLevel: lvl,
    });
  };

  const handleOpenFromHome = (lvl: LevelNumber) => {
    setToolMode("cursor");
    persistState({
      ...state,
      currentLevel: lvl,
    });
    setScreen("game");
  };

  const handleStartFresh = () => {
    setToolMode("cursor");
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...createEmptyLevelProgress(),
          phase: "phone",
        },
      },
    });
  };

  const handleResumeCase = () => {
    setToolMode("cursor");
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          phase: "phone",
        },
      },
    });
  };

  const handleAppOpened = (appId: string) => {
    const curr = state.levels[state.currentLevel];
    if (curr.openedApps.includes(appId)) return;
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [state.currentLevel]: {
          ...curr,
          openedApps: [...curr.openedApps, appId],
        },
      },
    });
  };

  const handleUnlockPhone = () => {
    playUnlockSound(state.sfxEnabled, state.sfxVolume);
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          phoneUnlocked: true,
        },
      },
    });
  };

  const handlePinAttemptFailed = () => {
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinAttempts: levelProgress.pinAttempts + 1,
        },
      },
    });
  };

  const handleRecordEvidence = (evidenceId: string) => {
    const curr = state.levels[state.currentLevel];
    const nextEvidence = addEvidence(curr.discoveredEvidence, evidenceId);
    if (nextEvidence === curr.discoveredEvidence) return;
    if (
      isReviewReadyForLevel(
        state.currentLevel,
        nextEvidence,
        curr.pinConnections
      )
    ) {
      playUnlockSound(state.sfxEnabled, state.sfxVolume);
    } else {
      playPinSound(state.sfxEnabled, state.sfxVolume);
    }
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [state.currentLevel]: {
          ...curr,
          discoveredEvidence: nextEvidence,
        },
      },
    });
  };

  const handleAddConnection = (fromId: string, toId: string) => {
    const exists = levelProgress.pinConnections.some(
      (c) =>
        (c.from === fromId && c.to === toId) ||
        (c.from === toId && c.to === fromId)
    );
    if (exists) return;
    const nextConnections = [
      ...levelProgress.pinConnections,
      { from: fromId, to: toId },
    ];
    const wasReady = isReviewReadyForLevel(
      activeLevel,
      levelProgress.discoveredEvidence,
      levelProgress.pinConnections
    );
    const nowReady = isReviewReadyForLevel(
      activeLevel,
      levelProgress.discoveredEvidence,
      nextConnections
    );
    if (nowReady && !wasReady) {
      playUnlockSound(state.sfxEnabled, state.sfxVolume);
    }
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinConnections: nextConnections,
        },
      },
    });
  };

  const handleClearConnections = () => {
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinConnections: [],
        },
      },
    });
  };

  const handleRemoveConnection = (fromId: string, toId: string) => {
    const nextConnections = levelProgress.pinConnections.filter(
      (conn) =>
        !(
          (conn.from === fromId && conn.to === toId) ||
          (conn.from === toId && conn.to === fromId)
        )
    );
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinConnections: nextConnections,
        },
      },
    });
  };

  const handleUpdatePinPosition = (pinId: string, pos: PinPosition) => {
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinPositions: {
            ...levelProgress.pinPositions,
            [pinId]: pos,
          },
        },
      },
    });
  };

  const handleProceedToReview = () => {
    if (
      !isReviewReadyForLevel(
        activeLevel,
        levelProgress.discoveredEvidence,
        levelProgress.pinConnections
      )
    ) {
      return;
    }
    setToolMode("cursor");
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          phase: "review",
        },
      },
    });
  };

  const handleChooseEnding = (choice: "A" | "B") => {
    playUnlockSound(state.sfxEnabled, state.sfxVolume);
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          phase: "ending",
          endingChoice: choice,
          completed: true,
        },
      },
    });
  };

  const handleRestartCase = () => {
    setToolMode("cursor");
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: createEmptyLevelProgress(),
      },
    });
  };

  const handleResetAll = () => {
    setToolMode("cursor");
    clearGameState();
    const resetState: MultiLevelGameState = {
      ...INITIAL_GAME_STATE,
      musicEnabled: state.musicEnabled,
      sfxEnabled: state.sfxEnabled,
      musicVolume: state.musicVolume,
      sfxVolume: state.sfxVolume,
    };
    setState(resetState);
    stateRef.current = resetState;
    if (!saveGameState(resetState)) {
      setStorageAvailable(false);
    }
  };

  const allSoundOn = state.musicEnabled || state.sfxEnabled;

  const handleToggleAllSound = () => {
    const nextEnabled = !allSoundOn;
    if (nextEnabled) {
      persistState({
        ...state,
        musicEnabled: true,
        sfxEnabled: true,
      });
      startAmbientMusic(true, state.musicVolume);
      playTapSound(true, state.sfxVolume);
    } else {
      stopAmbientMusic();
      persistState({
        ...state,
        musicEnabled: false,
        sfxEnabled: false,
      });
    }
  };

  const handleToggleMusic = () => {
    const nextEnabled = !state.musicEnabled;
    if (nextEnabled) {
      startAmbientMusic(true, state.musicVolume);
    } else {
      stopAmbientMusic();
    }
    persistState({
      ...state,
      musicEnabled: nextEnabled,
    });
  };

  const handleToggleSfx = () => {
    const nextEnabled = !state.sfxEnabled;
    persistState({
      ...state,
      sfxEnabled: nextEnabled,
    });
    if (nextEnabled) {
      playTapSound(true, state.sfxVolume);
    }
  };

  const handleMusicVolumeChange = (volume: number) => {
    const clamped = Math.max(0, Math.min(1, volume));
    persistState({
      ...state,
      musicVolume: clamped,
    });
    setAmbientMusicVolume(clamped);
  };

  const handleSfxVolumeChange = (volume: number) => {
    const clamped = Math.max(0, Math.min(1, volume));
    persistState({
      ...state,
      sfxVolume: clamped,
    });
  };

  const totalTimePlayed = LEVEL_NUMBERS.reduce(
    (sum, lvl) => sum + state.levels[lvl].elapsedSeconds,
    0
  );
  const casesSolved = LEVEL_NUMBERS.filter(
    (lvl) => state.levels[lvl].completed
  ).length;
  const hasAnyProgress = LEVEL_NUMBERS.some((lvl) => {
    const prog = state.levels[lvl];
    return (
      prog.completed ||
      prog.elapsedSeconds > 0 ||
      prog.discoveredEvidence.length > 0 ||
      prog.pinConnections.length > 0
    );
  });
  const homeCases: HomeCaseSummary[] = LEVEL_NUMBERS.map((lvl) => {
    const cfg = LEVELS[lvl];
    const prog = state.levels[lvl];
    return {
      level: lvl,
      caseCode: cfg.caseCode,
      title: cfg.title,
      owner: cfg.owner,
      ownerRole: cfg.ownerRole,
      appsCount: cfg.apps.length,
      solved: prog.completed,
      started:
        prog.completed ||
        prog.elapsedSeconds > 0 ||
        prog.discoveredEvidence.length > 0 ||
        prog.pinConnections.length > 0,
      discoveredCount: cfg.requiredEvidenceIds.filter((id) =>
        prog.discoveredEvidence.includes(id)
      ).length,
      requiredCount: cfg.requiredEvidenceIds.length,
    };
  });
  const requiredFoundCount = levelConfig.requiredEvidenceIds.filter((id) =>
    levelProgress.discoveredEvidence.includes(id)
  ).length;
  const reviewReady = isReviewReadyForLevel(
    activeLevel,
    levelProgress.discoveredEvidence,
    levelProgress.pinConnections
  );
  const hasSavedProgressForCurrent =
    levelProgress.discoveredEvidence.length > 0 ||
    levelProgress.elapsedSeconds > 0;

  if (!hydrated) {
    return (
      <div className="game-backdrop">
        <div className="ambient-dust" aria-hidden="true">
          {DUST_MOTES.map((mote, idx) => (
            <span
              key={idx}
              className="ambient-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: mote.delay,
                animationDuration: mote.duration,
              }}
            />
          ))}
        </div>
        <div className="site-shell">
          <header className="site-header">
            <h1 className="site-title">After the Tone</h1>
          </header>
        </div>
      </div>
    );
  }

  return (
    <div className="game-backdrop">
      <div className="ambient-dust" aria-hidden="true">
        {DUST_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="ambient-mote"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {screen === "home" ? (
        <div className="site-shell site-shell-home">
          <GameHome
            allSoundOn={allSoundOn}
            musicEnabled={state.musicEnabled}
            sfxEnabled={state.sfxEnabled}
            musicVolume={state.musicVolume}
            sfxVolume={state.sfxVolume}
            hasAnyProgress={hasAnyProgress}
            solvedCount={casesSolved}
            totalLevels={LEVEL_NUMBERS.length}
            currentLevel={activeLevel}
            cases={homeCases}
            storageAvailable={storageAvailable}
            onStart={() => {
              setToolMode("cursor");
              setScreen("game");
            }}
            onOpenCase={handleOpenFromHome}
            onToggleAllSound={handleToggleAllSound}
            onToggleMusic={handleToggleMusic}
            onToggleSfx={handleToggleSfx}
            onMusicVolumeChange={handleMusicVolumeChange}
            onSfxVolumeChange={handleSfxVolumeChange}
            onResetAll={handleResetAll}
          />
        </div>
      ) : (
        <div className="site-shell site-shell-game">
          <header className="site-header game-header">
            <div className="site-brand">
              <div className="brand-title-row">
                <h1 className="site-title">After the Tone</h1>
                <span className="case-badge">{levelConfig.caseCode}</span>
              </div>
              <p className="site-subtitle">
                {levelConfig.title} <span aria-hidden="true">·</span>{" "}
                {levelConfig.owner}
              </p>
            </div>

            <div className="header-controls">
              <button
                type="button"
                className="header-btn"
                onClick={() => {
                  setToolMode("cursor");
                  setScreen("home");
                }}
              >
                Main Menu
              </button>
              <button
                type="button"
                className="header-btn sound-toggle-btn"
                aria-pressed={allSoundOn}
                aria-label={
                  allSoundOn
                    ? "All sounds on: ambient music and interaction effects. Click to mute everything."
                    : "All sounds off. Click to enable music and interaction effects."
                }
                title="All sounds on/off"
                onClick={handleToggleAllSound}
              >
                <span
                  className={`sound-indicator${allSoundOn ? " on" : ""}`}
                  aria-hidden="true"
                />
                {allSoundOn ? "Sound On" : "Sound Off"}
              </button>
            </div>
          </header>

          {levelProgress.phase === "phone" && (
            <section className="desk-command-bar" aria-label="Case tools and stats">
              <div className="tool-group" role="group" aria-label="Investigation tools">
                <button
                  type="button"
                  className={`tool-btn${toolMode === "cursor" ? " active" : ""}`}
                  aria-pressed={toolMode === "cursor"}
                  onClick={() => {
                    setToolMode("cursor");
                  }}
                >
                  <span className="tool-dot cursor" aria-hidden="true" />
                  <span className="tool-btn-text">
                    <span className="tool-btn-name">Cursor</span>
                    <span className="tool-btn-hint">Browse · drag</span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`tool-btn highlighter${
                    toolMode === "highlighter" ? " active" : ""
                  }`}
                  aria-pressed={toolMode === "highlighter"}
                  onClick={() => {
                    setToolMode("highlighter");
                  }}
                >
                  <span className="tool-dot highlighter" aria-hidden="true" />
                  <span className="tool-btn-text">
                    <span className="tool-btn-name">Highlighter</span>
                    <span className="tool-btn-hint">Pin clues</span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`tool-btn marker${
                    toolMode === "marker" ? " active" : ""
                  }`}
                  aria-pressed={toolMode === "marker"}
                  onClick={() => {
                    setToolMode("marker");
                  }}
                >
                  <span className="tool-dot marker" aria-hidden="true" />
                  <span className="tool-btn-text">
                    <span className="tool-btn-name">Red Marker</span>
                    <span className="tool-btn-hint">Link chain</span>
                  </span>
                </button>
              </div>

              <div className="command-stats">
                <div className="mini-stat">
                  <span className="stat-label">Case Time</span>
                  <span className="stat-value">
                    {formatDuration(levelProgress.elapsedSeconds)}
                  </span>
                </div>
                <div className="mini-stat">
                  <span className="stat-label">Key Clues</span>
                  <span className="stat-value">
                    {requiredFoundCount} / {levelConfig.requiredEvidenceIds.length}
                  </span>
                </div>
                <div className="mini-stat">
                  <span className="stat-label">Apps</span>
                  <span className="stat-value">
                    {levelProgress.openedApps.length} /{" "}
                    {levelConfig.apps.length}
                  </span>
                </div>
                <div className="mini-stat">
                  <span className="stat-label">Total</span>
                  <span className="stat-value">
                    {formatDuration(totalTimePlayed)}
                  </span>
                </div>
                <div className="mini-stat">
                  <span className="stat-label">Solved</span>
                  <span className="stat-value">
                    {casesSolved} / {LEVEL_NUMBERS.length}
                  </span>
                </div>
              </div>

              <div className="command-actions">
                <button
                  type="button"
                  className="stat-btn"
                  onClick={handleRestartCase}
                >
                  Restart Case
                </button>
                <button
                  type="button"
                  className="stat-btn subtle"
                  onClick={handleResetAll}
                >
                  Reset All
                </button>
              </div>
            </section>
          )}

          {levelProgress.phase === "intro" && (
            <NewspaperIntro
              levelConfig={levelConfig}
              hasSavedProgress={hasSavedProgressForCurrent}
              storageAvailable={storageAvailable}
              onStart={handleStartFresh}
              onResume={handleResumeCase}
            />
          )}

          {levelProgress.phase === "phone" && (
            <div className="desk-workspace">
              <aside className="case-rail" aria-label="Case files">
                <span className="case-rail-title">Cases</span>
                {LEVEL_NUMBERS.map((lvl) => {
                  const cfg = LEVELS[lvl];
                  const prog = state.levels[lvl];
                  const isActive = lvl === activeLevel;
                  const statusLabel = prog.completed
                    ? "Solved"
                    : isActive
                    ? "Active"
                    : "Open";
                  return (
                    <button
                      key={lvl}
                      type="button"
                      className={`case-rail-btn${isActive ? " active" : ""}${
                        prog.completed ? " solved" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={`${cfg.caseCode}: ${cfg.title}. ${statusLabel}.`}
                      title={`${cfg.caseCode} — ${cfg.title}`}
                      onClick={() => handleSelectLevel(lvl)}
                    >
                      <span className="rail-num">
                        {String(lvl).padStart(2, "0")}
                      </span>
                      <span className="rail-status">{statusLabel}</span>
                    </button>
                  );
                })}
              </aside>

              <Pinboard
                levelConfig={levelConfig}
                discoveredEvidence={levelProgress.discoveredEvidence}
                pinConnections={levelProgress.pinConnections}
                pinPositions={levelProgress.pinPositions}
                toolMode={toolMode}
                onAddConnection={handleAddConnection}
                onRemoveConnection={handleRemoveConnection}
                onClearConnections={handleClearConnections}
                onUpdatePosition={handleUpdatePinPosition}
              />

              <div className="phone-stage-col">
                <PhoneShell
                  key={`phone-lvl-${activeLevel}`}
                  levelConfig={levelConfig}
                  toolMode={toolMode}
                  discoveredEvidence={levelProgress.discoveredEvidence}
                  phoneUnlocked={levelProgress.phoneUnlocked}
                  pinAttempts={levelProgress.pinAttempts}
                  onUnlockPhone={handleUnlockPhone}
                  onPinAttemptFailed={handlePinAttemptFailed}
                  onAppOpened={handleAppOpened}
                  onDenySound={() =>
                    playDenySound(state.sfxEnabled, state.sfxVolume)
                  }
                  onPageTurnSound={() =>
                    playPageTurnSound(state.sfxEnabled, state.sfxVolume)
                  }
                  onRecordEvidence={handleRecordEvidence}
                />
              </div>
            </div>
          )}

          {levelProgress.phase === "phone" && (
            <section className="desk-review-bar" aria-label="Case review">
              <div className="review-bar-text">
                <span className="review-bar-kicker">
                  {levelConfig.caseCode} · Review
                </span>
                <p className="review-bar-status">
                  {reviewReady
                    ? "All key clues are pinned and linked. Review the evidence and submit your conclusion."
                    : requiredFoundCount <
                      levelConfig.requiredEvidenceIds.length
                    ? `Pin all key clues with the Highlighter (${requiredFoundCount} / ${levelConfig.requiredEvidenceIds.length}).`
                    : "Link all key clues into one unbroken chain with the Red Marker to unlock review."}
                </p>
              </div>
              <button
                type="button"
                className="btn-primary review-bar-btn"
                disabled={!reviewReady}
                onClick={handleProceedToReview}
              >
                Review &amp; Submit
              </button>
            </section>
          )}

          {levelProgress.phase === "review" && (
            <div className="center-stage">
              <ReviewScreen
                levelConfig={levelConfig}
                onBackToPhone={() =>
                  persistState({
                    ...state,
                    levels: {
                      ...state.levels,
                      [activeLevel]: {
                        ...levelProgress,
                        phase: "phone",
                      },
                    },
                  })
                }
                onChoose={handleChooseEnding}
              />
            </div>
          )}

          {levelProgress.phase === "ending" && levelProgress.endingChoice && (
            <div className="center-stage">
              <EndingScreen
                levelConfig={levelConfig}
                choice={levelProgress.endingChoice}
                elapsedSeconds={levelProgress.elapsedSeconds}
                hintsUsed={levelProgress.hintsUsedCount}
                onRestart={handleRestartCase}
                onNextLevel={(nextLvl) => handleSelectLevel(nextLvl)}
              />
            </div>
          )}
        </div>
      )}

      {screen === "game" && levelProgress.phase === "phone" && (
        <HintWidget
          caseCode={levelConfig.caseCode}
          hints={levelConfig.hints}
          hintsUsedCount={levelProgress.hintsUsedCount}
          onRevealHint={() => {
            if (levelProgress.hintsUsedCount >= levelConfig.hints.length) {
              return;
            }
            persistState({
              ...state,
              levels: {
                ...state.levels,
                [activeLevel]: {
                  ...levelProgress,
                  hintsUsedCount: levelProgress.hintsUsedCount + 1,
                },
              },
            });
          }}
        />
      )}
    </div>
  );
}
