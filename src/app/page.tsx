"use client";

import React, { useEffect, useState } from "react";
import { ClueId } from "@/data/caseData";
import {
  GameState,
  INITIAL_GAME_STATE,
  addClue,
  clearGameState,
  hasAllClues,
  loadSavedState,
  saveGameState,
} from "@/lib/gameState";
import { PhoneShell } from "@/components/PhoneShell";
import {
  EndingScreen,
  IntroScreen,
  ReviewScreen,
} from "@/components/StoryScreens";

export default function HomePage() {
  const [state, setState] = useState<GameState>(INITIAL_GAME_STATE);
  const [savedResumeState, setSavedResumeState] = useState<GameState | null>(
    null
  );
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const { state: loaded, storageAvailable: available } = loadSavedState();
    setStorageAvailable(available);

    if (
      loaded.phase !== "intro" ||
      loaded.discoveredClues.length > 0 ||
      loaded.endingChoice !== null
    ) {
      if (loaded.phase === "ending" && loaded.endingChoice) {
        setState(loaded);
      } else {
        setSavedResumeState(loaded);
      }
    }
    setHydrated(true);
  }, []);

  const updateAndPersist = (next: GameState) => {
    setState(next);
    const saved = saveGameState(next);
    if (!saved) {
      setStorageAvailable(false);
    }
  };

  const handleStartNew = () => {
    clearGameState();
    setSavedResumeState(null);
    updateAndPersist({
      phase: "phone",
      discoveredClues: [],
      endingChoice: null,
    });
  };

  const handleResume = () => {
    if (!savedResumeState) return;
    setState(savedResumeState);
    setSavedResumeState(null);
  };

  const handleDiscoverClue = (clue: ClueId) => {
    setState((prev) => {
      const nextClues = addClue(prev.discoveredClues, clue);
      if (nextClues === prev.discoveredClues) {
        return prev;
      }
      const nextState: GameState = {
        ...prev,
        discoveredClues: nextClues,
      };
      saveGameState(nextState);
      return nextState;
    });
  };

  const handleProceedToReview = () => {
    if (!hasAllClues(state.discoveredClues)) return;
    updateAndPersist({
      ...state,
      phase: "review",
    });
  };

  const handleChooseEnding = (choice: "A" | "B") => {
    updateAndPersist({
      ...state,
      phase: "ending",
      endingChoice: choice,
    });
  };

  const handleRestart = () => {
    clearGameState();
    setSavedResumeState(null);
    setState(INITIAL_GAME_STATE);
  };

  if (!hydrated) {
    return (
      <div className="scene-shell">
        <main className="story-card">
          <p className="story-kicker">Interactive Mystery</p>
          <h1 className="story-title">After the Tone</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="scene-shell">
      {state.phase === "intro" && (
        <IntroScreen
          hasSavedProgress={savedResumeState !== null}
          storageAvailable={storageAvailable}
          onStart={handleStartNew}
          onResume={handleResume}
        />
      )}

      {state.phase === "phone" && (
        <PhoneShell
          discoveredClues={state.discoveredClues}
          storageAvailable={storageAvailable}
          onDiscoverClue={handleDiscoverClue}
          onProceedToReview={handleProceedToReview}
          onRestart={handleRestart}
        />
      )}

      {state.phase === "review" && (
        <ReviewScreen
          onBackToPhone={() =>
            updateAndPersist({ ...state, phase: "phone" })
          }
          onChoose={handleChooseEnding}
        />
      )}

      {state.phase === "ending" && state.endingChoice && (
        <EndingScreen choice={state.endingChoice} onRestart={handleRestart} />
      )}
    </div>
  );
}
