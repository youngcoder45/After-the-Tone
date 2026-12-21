import React, { useState } from "react";

interface GameHomeProps {
  soundEnabled: boolean;
  hasAnyProgress: boolean;
  solvedCount: number;
  totalLevels: number;
  storageAvailable: boolean;
  onStart: () => void;
  onToggleSound: () => void;
  onResetAll: () => void;
}

export function GameHome({
  soundEnabled,
  hasAnyProgress,
  solvedCount,
  totalLevels,
  storageAvailable,
  onStart,
  onToggleSound,
  onResetAll,
}: GameHomeProps) {
  const [panel, setPanel] = useState<"howto" | "settings" | null>(null);

  const togglePanel = (next: "howto" | "settings") => {
    setPanel((prev) => (prev === next ? null : next));
  };

  return (
    <main className="game-home" aria-label="After the Tone main menu">
      <header className="site-header game-home-header">
        <div className="site-brand">
          <div className="brand-title-row">
            <h1 className="site-title">After the Tone</h1>
          </div>
          <p className="site-subtitle">
            A short mystery in three recovered phones
          </p>
        </div>
      </header>

      <section className="game-home-card">
        <p className="home-kicker">Detective desk</p>
        <h2 className="home-heading">
          Read the phone. Pin the clues. Link the chain.
        </h2>
        <p className="home-lead">
          You have three recovered phones on the desk. Each one holds a case
          that was never closed. Open the apps, pin the key clues to the
          board, and link them into one unbroken chain before you review the
          evidence.
        </p>

        {!storageAvailable && (
          <p className="home-warning" role="status">
            Browser storage is unavailable in this session. Refreshing will
            restart your progress.
          </p>
        )}

        <div className="home-actions">
          <button type="button" className="btn-primary home-btn-main" onClick={onStart}>
            {hasAnyProgress ? "Continue Game" : "Start Game"}
          </button>
          <button
            type="button"
            className="btn-secondary home-btn"
            aria-expanded={panel === "howto"}
            onClick={() => togglePanel("howto")}
          >
            How to Play
          </button>
          <button
            type="button"
            className="btn-secondary home-btn"
            aria-expanded={panel === "settings"}
            onClick={() => togglePanel("settings")}
          >
            Settings
          </button>
        </div>

        <p className="home-progress-note">
          {hasAnyProgress
            ? `Saved progress: ${solvedCount} of ${totalLevels} cases solved.`
            : `${totalLevels} cases waiting on the board.`}
        </p>

        {panel === "howto" && (
          <section className="home-panel" aria-label="How to play">
            <h3 className="home-panel-title">How to Play</h3>
            <ol className="home-steps">
              <li>
                <strong>Read the case.</strong> Start with the newspaper
                briefing, then examine the recovered phone.
              </li>
              <li>
                <strong>Pin key clues.</strong> Choose the Highlighter tool,
                open the right app, and click each key clue to pin it to the
                board.
              </li>
              <li>
                <strong>Link the chain.</strong> Choose the Red Marker tool and
                click two pinned key clues to draw a line. Link every key clue
                into one unbroken chain. Two separate pairs do not count.
              </li>
              <li>
                <strong>Review and submit.</strong> When the chain is complete,
                use Review &amp; Submit below the desk to choose your
                conclusion.
              </li>
            </ol>
            <p className="home-panel-note">
              Key clues must reach each other in one chain. The order does not
              matter.
            </p>
            <button
              type="button"
              className="home-panel-close"
              onClick={() => setPanel(null)}
            >
              Close
            </button>
          </section>
        )}

        {panel === "settings" && (
          <section className="home-panel" aria-label="Settings">
            <h3 className="home-panel-title">Settings</h3>

            <div className="home-setting-row">
              <div>
                <span className="home-setting-label">Sound</span>
                <span className="home-setting-hint">
                  Ambient room music and interface sounds.
                </span>
              </div>
              <button
                type="button"
                className="home-setting-btn"
                aria-pressed={soundEnabled}
                onClick={onToggleSound}
              >
                {soundEnabled ? "Sound: On" : "Sound: Off"}
              </button>
            </div>

            <div className="home-setting-row">
              <div>
                <span className="home-setting-label">Saved progress</span>
                <span className="home-setting-hint">
                  Clear all cases, clues, lines, and timers.
                </span>
              </div>
              <button
                type="button"
                className="home-setting-btn danger"
                disabled={!hasAnyProgress}
                onClick={onResetAll}
              >
                Reset All Progress
              </button>
            </div>

            <button
              type="button"
              className="home-panel-close"
              onClick={() => setPanel(null)}
            >
              Close
            </button>
          </section>
        )}
      </section>
    </main>
  );
}
