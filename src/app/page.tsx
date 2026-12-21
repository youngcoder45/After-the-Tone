"use client";

import React, { useEffect, useState } from "react";
import { LEVELS, LevelNumber } from "@/data/levelsData";
import {
  INITIAL_GAME_STATE,
  MultiLevelGameState,
  addEvidence,
  clearGameState,
  createEmptyLevelProgress,
  formatDuration,
  hasAllEvidenceForLevel,
  loadSavedState,
  saveGameState,
} from "@/lib/gameState";
import { PhoneShell } from "@/components/PhoneShell";
import {
  EndingScreen,
  IntroScreen,
  ReviewScreen,
} from "@/components/StoryScreens";
import { HintWidget } from "@/components/HintWidget";

const LEVEL_NUMBERS: LevelNumber[] = [1, 2, 3];

export default function HomePage() {
  const [state, setState] = useState<MultiLevelGameState>(INITIAL_GAME_STATE);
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

  // Live timer while exploring the phone or reviewing findings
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
    persistState({
      ...state,
      currentLevel: lvl,
    });
  };

  const handleStartFresh = () => {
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

  const handleProceedToReview = () => {
    if (
      !hasAllEvidenceForLevel(activeLevel, levelProgress.discoveredEvidence)
    ) {
      return;
    }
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
    persistState({
      ...state,
      levels: {
        ...state.levels,
        [activeLevel]: createEmptyLevelProgress(),
      },
    });
  };

  const handleResetAll = () => {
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
  const allEvidenceFound = hasAllEvidenceForLevel(
    activeLevel,
    levelProgress.discoveredEvidence
  );
  const hasSavedProgressForCurrent =
    levelProgress.discoveredEvidence.length > 0 ||
    levelProgress.elapsedSeconds > 0;

  if (!hydrated) {
    return (
      <div className="site-shell">
        <header className="site-header">
          <div className="site-brand">
            <h1 className="site-title">After the Tone</h1>
            <p className="site-subtitle">Recovered Device Mystery</p>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-brand">
          <h1 className="site-title">After the Tone</h1>
          <p className="site-subtitle">
            Recovered Device Mystery · {levelConfig.caseCode}:{" "}
            {levelConfig.title}
          </p>
        </div>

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
      </header>

      <section className="stats-bar" aria-label="Case statistics">
        <div className="stat-item">
          <span className="stat-label">Case Time</span>
          <span className="stat-value">
            {formatDuration(levelProgress.elapsedSeconds)}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Played</span>
          <span className="stat-value">{formatDuration(totalTimePlayed)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Evidence</span>
          <span className="stat-value">
            {levelProgress.discoveredEvidence.length} /{" "}
            {levelConfig.requiredEvidenceIds.length}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Apps Opened</span>
          <span className="stat-value">{levelProgress.appsOpenedCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Cases Solved</span>
          <span className="stat-value">{casesSolved} / 3</span>
        </div>
        <div className="stat-actions">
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

      <div className="stage-area">
        {levelProgress.phase === "intro" && (
          <IntroScreen
            levelConfig={levelConfig}
            hasSavedProgress={hasSavedProgressForCurrent}
            storageAvailable={storageAvailable}
            onStart={handleStartFresh}
            onResume={handleResumeCase}
          />
        )}

        {levelProgress.phase === "phone" && (
          <PhoneShell
            key={`phone-lvl-${activeLevel}`}
            levelConfig={levelConfig}
            allEvidenceFound={allEvidenceFound}
            onAppOpened={handleAppOpened}
            onRecordEvidence={handleRecordEvidence}
            onProceedToReview={handleProceedToReview}
          />
        )}

        {levelProgress.phase === "review" && (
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
        )}

        {levelProgress.phase === "ending" && levelProgress.endingChoice && (
          <EndingScreen
            levelConfig={levelConfig}
            choice={levelProgress.endingChoice}
            elapsedSeconds={levelProgress.elapsedSeconds}
            hintsUsed={levelProgress.hintsUsedCount}
            onRestart={handleRestartCase}
            onNextLevel={(nextLvl) => handleSelectLevel(nextLvl)}
          />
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
