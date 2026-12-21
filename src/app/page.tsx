"use client";

import React, { useEffect, useState } from "react";
import { LEVELS, LevelNumber, ToolMode } from "@/data/levelsData";
import {
  INITIAL_GAME_STATE,
  MultiLevelGameState,
  PinPosition,
  addEvidence,
  clearGameState,
  createEmptyLevelProgress,
  formatDuration,
  hasAllEvidenceForLevel,
  loadSavedState,
  saveGameState,
} from "@/lib/gameState";
import { playTapSound, playUnlockSound } from "@/lib/soundEffects";
import { NewspaperIntro } from "@/components/NewspaperIntro";
import { Pinboard } from "@/components/Pinboard";
import { PhoneShell } from "@/components/PhoneShell";
import { EndingScreen, ReviewScreen } from "@/components/StoryScreens";
import { HintWidget } from "@/components/HintWidget";

const LEVEL_NUMBERS: LevelNumber[] = [1, 2, 3];

export default function HomePage() {
  const [state, setState] = useState<MultiLevelGameState>(INITIAL_GAME_STATE);
  const [toolMode, setToolMode] = useState<ToolMode>("cursor");
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const { state: loaded, storageAvailable: available } = loadSavedState();
    setState(loaded);
    setStorageAvailable(available);
    setHydrated(true);
  }, []);

  const activeLevel = state.currentLevel;
  const levelConfig = LEVELS[activeLevel];
  const levelProgress = state.levels[activeLevel];

  useEffect(() => {
    if (!hydrated) return;
    if (levelProgress.phase !== "phone" && levelProgress.phase !== "review") {
      return;
    }

    const interval = window.setInterval(() => {
      setState((prev) => {
        const lvl = prev.currentLevel;
        const curr = prev.levels[lvl];
        if (curr.phase !== "phone" && curr.phase !== "review") {
          return prev;
        }
        const next: MultiLevelGameState = {
          ...prev,
          levels: {
            ...prev.levels,
            [lvl]: {
              ...curr,
              elapsedSeconds: curr.elapsedSeconds + 1,
            },
          },
        };
        if (next.levels[lvl].elapsedSeconds % 5 === 0) {
          saveGameState(next);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hydrated, levelProgress.phase]);

  const persistState = (next: MultiLevelGameState) => {
    setState(next);
    const saved = saveGameState(next);
    if (!saved) {
      setStorageAvailable(false);
    }
  };

  const handleSelectLevel = (lvl: LevelNumber) => {
    playTapSound(state.soundEnabled);
    setToolMode("cursor");
    persistState({
      ...state,
      currentLevel: lvl,
    });
  };

  const handleStartFresh = () => {
    playTapSound(state.soundEnabled);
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
    playTapSound(state.soundEnabled);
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

  const handleAppOpened = () => {
    setState((prev) => {
      const lvl = prev.currentLevel;
      const curr = prev.levels[lvl];
      const next: MultiLevelGameState = {
        ...prev,
        levels: {
          ...prev.levels,
          [lvl]: {
            ...curr,
            appsOpenedCount: curr.appsOpenedCount + 1,
          },
        },
      };
      saveGameState(next);
      return next;
    });
  };

  const handleRecordEvidence = (evidenceId: string) => {
    setState((prev) => {
      const lvl = prev.currentLevel;
      const curr = prev.levels[lvl];
      const nextEvidence = addEvidence(curr.discoveredEvidence, evidenceId);
      if (nextEvidence === curr.discoveredEvidence) {
        return prev;
      }
      if (hasAllEvidenceForLevel(lvl, nextEvidence)) {
        playUnlockSound(prev.soundEnabled);
      } else {
        playTapSound(prev.soundEnabled);
      }
      const next: MultiLevelGameState = {
        ...prev,
        levels: {
          ...prev.levels,
          [lvl]: {
            ...curr,
            discoveredEvidence: nextEvidence,
          },
        },
      };
      saveGameState(next);
      return next;
    });
  };

  const handleAddConnection = (fromId: string, toId: string) => {
    const exists = levelProgress.pinConnections.some(
      (c) =>
        (c.from === fromId && c.to === toId) ||
        (c.from === toId && c.to === fromId)
    );
    if (exists) return;
    playTapSound(state.soundEnabled);
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: {
          ...levelProgress,
          pinConnections: [
            ...levelProgress.pinConnections,
            { from: fromId, to: toId },
          ],
        },
      },
    });
  };

  const handleClearConnections = () => {
    playTapSound(state.soundEnabled);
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
      !hasAllEvidenceForLevel(activeLevel, levelProgress.discoveredEvidence)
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
    playUnlockSound(state.soundEnabled);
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
    playTapSound(state.soundEnabled);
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
    playTapSound(state.soundEnabled);
    setToolMode("cursor");
    clearGameState();
    setState(INITIAL_GAME_STATE);
  };

  const totalTimePlayed = LEVEL_NUMBERS.reduce(
    (sum, lvl) => sum + state.levels[lvl].elapsedSeconds,
    0
  );
  const casesSolved = LEVEL_NUMBERS.filter(
    (lvl) => state.levels[lvl].completed
  ).length;
  const requiredFoundCount = levelConfig.requiredEvidenceIds.filter((id) =>
    levelProgress.discoveredEvidence.includes(id)
  ).length;
  const allEvidenceFound = hasAllEvidenceForLevel(
    activeLevel,
    levelProgress.discoveredEvidence
  );
  const hasSavedProgressForCurrent =
    levelProgress.discoveredEvidence.length > 0 ||
    levelProgress.elapsedSeconds > 0;

  if (!hydrated) {
    return (
      <div
        className="game-backdrop"
        style={{ backgroundImage: "url('/images/desk-backdrop.svg')" }}
      >
        <div className="site-shell">
          <header className="site-header">
            <h1 className="site-title">After the Tone</h1>
          </header>
        </div>
      </div>
    );
  }

  return (
    <div
      className="game-backdrop"
      style={{ backgroundImage: "url('/images/desk-backdrop.svg')" }}
    >
      <div className="site-shell">
        <header className="site-header">
          <div className="site-brand">
            <div className="brand-title-row">
              <h1 className="site-title">After the Tone</h1>
              <span className="case-badge">{levelConfig.caseCode}</span>
            </div>
            <p className="site-subtitle">
              {levelConfig.title} · {levelConfig.owner}
            </p>
          </div>

          <div className="header-controls">
            <nav className="level-switcher" aria-label="Select case level">
              {LEVEL_NUMBERS.map((lvl) => {
                const cfg = LEVELS[lvl];
                const prog = state.levels[lvl];
                const isActive = lvl === activeLevel;
                return (
                  <button
                    key={lvl}
                    type="button"
                    className={`level-tab${isActive ? " active" : ""}${
                      prog.completed ? " solved" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleSelectLevel(lvl)}
                  >
                    <span className="level-tab-code">{cfg.caseCode}</span>
                    <span className="level-tab-status">
                      {prog.completed ? "Solved" : isActive ? "Active" : "Open"}
                    </span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              className="sound-toggle-btn"
              aria-pressed={state.soundEnabled}
              onClick={() =>
                persistState({
                  ...state,
                  soundEnabled: !state.soundEnabled,
                })
              }
            >
              {state.soundEnabled ? "Sound: On" : "Sound: Off"}
            </button>
          </div>
        </header>

        {/* Top Stats & Tool Bar */}
        <section className="desk-command-bar" aria-label="Case tools and stats">
          {levelProgress.phase === "phone" && (
            <div className="tool-group" role="group" aria-label="Investigation tools">
              <button
                type="button"
                className={`tool-btn${toolMode === "cursor" ? " active" : ""}`}
                aria-pressed={toolMode === "cursor"}
                onClick={() => {
                  playTapSound(state.soundEnabled);
                  setToolMode("cursor");
                }}
              >
                <span className="tool-dot cursor" aria-hidden="true" />
                Cursor
              </button>
              <button
                type="button"
                className={`tool-btn highlighter${
                  toolMode === "highlighter" ? " active" : ""
                }`}
                aria-pressed={toolMode === "highlighter"}
                onClick={() => {
                  playTapSound(state.soundEnabled);
                  setToolMode("highlighter");
                }}
              >
                <span className="tool-dot highlighter" aria-hidden="true" />
                Highlighter
              </button>
              <button
                type="button"
                className={`tool-btn marker${
                  toolMode === "marker" ? " active" : ""
                }`}
                aria-pressed={toolMode === "marker"}
                onClick={() => {
                  playTapSound(state.soundEnabled);
                  setToolMode("marker");
                }}
              >
                <span className="tool-dot marker" aria-hidden="true" />
                Red Marker
              </button>
            </div>
          )}

          <div className="command-stats">
            <div className="mini-stat">
              <span className="stat-label">Case Time</span>
              <span className="stat-value">
                {formatDuration(levelProgress.elapsedSeconds)}
              </span>
            </div>
            <div className="mini-stat">
              <span className="stat-label">Total</span>
              <span className="stat-value">
                {formatDuration(totalTimePlayed)}
              </span>
            </div>
            <div className="mini-stat">
              <span className="stat-label">Key Clues</span>
              <span className="stat-value">
                {requiredFoundCount} / {levelConfig.requiredEvidenceIds.length}
              </span>
            </div>
            <div className="mini-stat">
              <span className="stat-label">Solved</span>
              <span className="stat-value">{casesSolved} / 3</span>
            </div>
          </div>

          <div className="command-actions">
            {levelProgress.phase === "phone" && (
              <button
                type="button"
                className="btn-primary"
                disabled={!allEvidenceFound}
                onClick={handleProceedToReview}
              >
                Review & Submit
              </button>
            )}
            {levelProgress.phase !== "intro" && (
              <button
                type="button"
                className="stat-btn"
                onClick={handleRestartCase}
              >
                Restart Case
              </button>
            )}
            <button
              type="button"
              className="stat-btn subtle"
              onClick={handleResetAll}
            >
              Reset All
            </button>
          </div>
        </section>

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
            <Pinboard
              levelConfig={levelConfig}
              discoveredEvidence={levelProgress.discoveredEvidence}
              pinConnections={levelProgress.pinConnections}
              pinPositions={levelProgress.pinPositions}
              toolMode={toolMode}
              onAddConnection={handleAddConnection}
              onClearConnections={handleClearConnections}
              onUpdatePosition={handleUpdatePinPosition}
            />

            <div className="phone-stage-col">
              <PhoneShell
                key={`phone-lvl-${activeLevel}`}
                levelConfig={levelConfig}
                toolMode={toolMode}
                discoveredEvidence={levelProgress.discoveredEvidence}
                allEvidenceFound={allEvidenceFound}
                onAppOpened={handleAppOpened}
                onTapSound={() => playTapSound(state.soundEnabled)}
                onRecordEvidence={handleRecordEvidence}
                onProceedToReview={handleProceedToReview}
              />
            </div>
          </div>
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

      {levelProgress.phase === "phone" && (
        <HintWidget
          caseCode={levelConfig.caseCode}
          hints={levelConfig.hints}
          hintsUsedCount={levelProgress.hintsUsedCount}
          onRevealHint={() => {
            if (levelProgress.hintsUsedCount >= levelConfig.hints.length) {
              return;
            }
            playTapSound(state.soundEnabled);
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
