import React, { useState } from "react";
import { LevelNumber } from "@/data/levelsData";

export interface HomeCaseSummary {
  level: LevelNumber;
  caseCode: string;
  title: string;
  owner: string;
  ownerRole: string;
  appsCount: number;
  solved: boolean;
  started: boolean;
  discoveredCount: number;
  requiredCount: number;
}

interface GameHomeProps {
  allSoundOn: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  hasAnyProgress: boolean;
  solvedCount: number;
  totalLevels: number;
  currentLevel: LevelNumber;
  cases: HomeCaseSummary[];
  storageAvailable: boolean;
  onStart: () => void;
  onOpenCase: (level: LevelNumber) => void;
  onToggleAllSound: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onMusicVolumeChange: (volume: number) => void;
  onSfxVolumeChange: (volume: number) => void;
  onResetAll: () => void;
}

const TOOLS = [
  {
    name: "Cursor",
    tag: "Browse and arrange",
    text: "Use the Cursor to read the phone, scroll apps, and drag pinned cards around the corkboard.",
  },
  {
    name: "Highlighter",
    tag: "Pin clues",
    text: "Open the right app, then click the exact clue item. A checkmark and 'Pinned' badge show it is on the board.",
  },
  {
    name: "Red Marker",
    tag: "Link the chain",
    text: "Click one pinned key clue, then a second one, to draw a marker line. Every key clue must join the same chain. In Red Marker mode, click × on a line to remove just that link.",
  },
];

const PLAY_STEPS = [
  {
    number: "01",
    title: "Read the case briefing",
    text: "Every case opens with a newspaper page. It names the owner, the phone, and what is at stake. Select 'Examine Recovered Phone' to begin. If you return later, 'Resume Analysis' keeps your board and timer.",
  },
  {
    number: "02",
    title: "Unlock and search the recovered phone",
    text: "The phone starts on a lock screen. Read the case note and notifications, then enter the four-digit passcode hinted in the case briefing. Once unlocked, open Messages, Notes, Photos, Calendar, Music, Mail, Maps, Voice Memos, and Files. Scroll every list, open threads and attachments, and read the small details. Different cases unlock different apps.",
  },
  {
    number: "03",
    title: "Pin the key clues",
    text: "Choose Highlighter in the desk toolbar. Open the exact item you want to keep and click it, or use its pin button. Key clues get pinned when you open and mark that specific item, not when you only open the app. You may pin extra items too; extra cards never hurt your case.",
  },
  {
    number: "04",
    title: "Build one unbroken chain",
    text: "Choose Red Marker and click two pinned key clues to connect them. Link all key clues into one single chain. The order does not matter: 1-2-3-4, 2-4-1-3, or any other route works, as long as every key clue is connected.",
  },
  {
    number: "05",
    title: "Review and submit",
    text: "Review & Submit sits below the desk, under the phone. It unlocks when all key clues are pinned and form one chain. Read the neutral summary, choose Option A or Option B, and see how the case resolves. Neither ending is marked right or wrong.",
  },
];

const DESK_FEATURES = [
  {
    index: "I",
    title: "Five recovered phones",
    text: "Each device is locked, read-only, and carrying its own quiet version of events.",
  },
  {
    index: "II",
    title: "One evidence board",
    text: "Pin the details that matter, then join every key clue with red marker.",
  },
  {
    index: "III",
    title: "Two defensible choices",
    text: "Every file ends with a decision. Neither ending is marked right or wrong.",
  },
];

export function GameHome({
  allSoundOn,
  musicEnabled,
  sfxEnabled,
  musicVolume,
  sfxVolume,
  hasAnyProgress,
  solvedCount,
  totalLevels,
  currentLevel,
  cases,
  storageAvailable,
  onStart,
  onOpenCase,
  onToggleAllSound,
  onToggleMusic,
  onToggleSfx,
  onMusicVolumeChange,
  onSfxVolumeChange,
  onResetAll,
}: GameHomeProps) {
  const [panel, setPanel] = useState<"howto" | "settings" | null>(null);

  const togglePanel = (next: "howto" | "settings") => {
    setPanel((prev) => (prev === next ? null : next));
  };

  const openedCases = cases.filter((item) => item.started || item.solved).length;

  return (
    <main className="game-home" aria-label="After the Tone main menu">
      <header className="home-topbar">
        <div className="home-brand">
          <span className="home-brand-mark" aria-hidden="true">
            AT
          </span>
          <div>
            <h1 className="site-title">After the Tone</h1>
            <p className="home-brand-sub">Recovered Devices Bureau · Case Desk</p>
          </div>
        </div>
        <div className="home-topbar-right">
          <p className="home-topbar-note">
            A five-case mystery told through recovered phones
          </p>
          <span className="home-topbar-stamp" aria-hidden="true">
            Case desk · open
          </span>
        </div>
      </header>

      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero-copy">
          <div className="home-hero-meta">
            <p className="home-kicker">Recovered devices · Case desk</p>
            <span className="home-desk-stamp" aria-hidden="true">
              Intake · {solvedCount} / {totalLevels} closed
            </span>
          </div>
          <h2 id="home-hero-title" className="home-heading">
            Every phone remembers what someone tried to forget.
          </h2>
          <p className="home-lead">
            Five recovered phones are waiting on the desk. Unlock each one, read
            the messages and notes, pin the clues that matter, and link them
            into one chain before you decide what to send. Every case ends with
            a choice, not an easy answer.
          </p>

          {!storageAvailable && (
            <p className="home-warning" role="status">
              Browser storage is unavailable in this session. Refreshing the
              page will restart your progress.
            </p>
          )}

          <div className="home-actions">
            <button
              type="button"
              className="btn-primary home-btn-main"
              onClick={onStart}
            >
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

          <dl className="home-stats-strip" aria-label="Your progress">
            <div>
              <dt>Cases solved</dt>
              <dd>
                {solvedCount} <span>/ {totalLevels}</span>
              </dd>
            </div>
            <div>
              <dt>Cases opened</dt>
              <dd>
                {openedCases} <span>/ {totalLevels}</span>
              </dd>
            </div>
            <div>
              <dt>Current file</dt>
              <dd>
                {String(currentLevel).padStart(2, "0")}{" "}
                <span>/ {String(totalLevels).padStart(2, "0")}</span>
              </dd>
            </div>
          </dl>
          <p className="home-progress-note">
            {hasAnyProgress
              ? `Progress saved on this device: ${solvedCount} of ${totalLevels} cases solved.`
              : `${totalLevels} cases are open on the board. Pick any case to begin.`}
          </p>
        </div>

        <aside className="home-docket" aria-label="Case docket">
          <div className="home-docket-head">
            <div>
              <span className="home-docket-kicker">Case docket · desk index</span>
              <h3 className="home-docket-title">Choose a recovered phone</h3>
            </div>
            <span className="home-docket-count">
              {solvedCount} of {totalLevels} solved
            </span>
          </div>

          <ol className="docket-list">
            {cases.map((item) => {
              const isCurrent = item.level === currentLevel;
              const statusLabel = item.solved
                ? "Solved"
                : item.started
                ? `${item.discoveredCount} / ${item.requiredCount} key clues`
                : "Open file";
              return (
                <li key={item.level}>
                  <button
                    type="button"
                    className={`docket-case${isCurrent ? " current" : ""}${
                      item.solved ? " solved" : ""
                    }${item.started && !item.solved ? " started" : ""}`}
                    onClick={() => onOpenCase(item.level)}
                    aria-label={`${item.caseCode}: ${item.title}. ${statusLabel}.`}
                  >
                    <span className="docket-num" aria-hidden="true">
                      <span className="docket-num-label">File</span>
                      {String(item.level).padStart(2, "0")}
                    </span>
                    <span className="docket-info">
                      <span className="docket-code">
                        {item.caseCode} · {item.appsCount} apps
                      </span>
                      <span className="docket-title">{item.title}</span>
                      <span className="docket-owner">
                        {item.owner} · {item.ownerRole}
                      </span>
                      {item.started && (
                        <span
                          className="docket-progress"
                          aria-hidden="true"
                        >
                          <span
                            className="docket-progress-fill"
                            style={{
                              width: `${Math.round(
                                (item.discoveredCount /
                                  Math.max(1, item.requiredCount)) *
                                  100
                              )}%`,
                            }}
                          />
                        </span>
                      )}
                    </span>
                    <span
                      className={`docket-status${
                        item.solved ? " solved" : item.started ? " active" : ""
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="docket-flow" aria-label="How a case flows">
            <span className="home-docket-kicker">Case flow</span>
            <ol className="docket-flow-list">
              <li>
                <span aria-hidden="true">1</span>Read the phone
              </li>
              <li>
                <span aria-hidden="true">2</span>Pin key clues
              </li>
              <li>
                <span aria-hidden="true">3</span>Link one chain
              </li>
              <li>
                <span aria-hidden="true">4</span>Review and decide
              </li>
            </ol>
          </div>
        </aside>
      </section>

      <section className="home-desk-strip" aria-label="About the case desk">
        {DESK_FEATURES.map((feature) => (
          <article key={feature.index} className="home-desk-card">
            <span className="home-desk-index" aria-hidden="true">
              {feature.index}
            </span>
            <div>
              <h3 className="home-desk-title">{feature.title}</h3>
              <p className="home-desk-text">{feature.text}</p>
            </div>
          </article>
        ))}
      </section>

      {panel === "howto" && (
        <section
          className="home-panel home-guide"
          id="how-to-play"
          aria-label="How to play"
        >
          <div className="home-panel-head">
            <div>
              <p className="home-kicker">Field manual · Desk procedure</p>
              <h3 className="home-panel-title">How to Play</h3>
            </div>
            <button
              type="button"
              className="home-panel-close"
              onClick={() => setPanel(null)}
            >
              Close guide
            </button>
          </div>

          <p className="home-guide-intro">
            You are the investigator on the other side of the desk. Nothing in
            the phone changes, and you cannot send messages inside the apps.
            Your only jobs are to read carefully, keep the right clues on the
            board, and connect them into one chain.
          </p>

          <ol className="guide-steps">
            {PLAY_STEPS.map((step) => (
              <li key={step.number} className="guide-step">
                <span className="guide-step-num" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h4 className="guide-step-title">{step.title}</h4>
                  <p className="guide-step-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="guide-tools">
            <h4 className="guide-subtitle">The three desk tools</h4>
            <div className="guide-tool-grid">
              {TOOLS.map((tool) => (
                <article key={tool.name} className="guide-tool">
                  <span
                    className={`guide-tool-swatch ${tool.name
                      .toLowerCase()
                      .replace(" ", "-")}`}
                    aria-hidden="true"
                  />
                  <span className="guide-tool-tag">{tool.tag}</span>
                  <h5 className="guide-tool-name">{tool.name}</h5>
                  <p className="guide-tool-text">{tool.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="guide-rule-box">
            <div>
              <p className="home-kicker">The chain rule</p>
              <h4 className="guide-rule-title">One chain, any order</h4>
            </div>
            <div className="guide-rule-examples">
              <p>
                <strong>Unlocks:</strong> A-B-C-D, or B-D-A-C. Every key clue is
                connected to the others through at least one line.
              </p>
              <p>
                <strong>Does not unlock:</strong> A-B and C-D. Those are two
                separate pairs, even though every clue has a line. Add one line
                between any clue in each pair, such as B-C.
              </p>
            </div>
          </div>

          <div className="guide-two-col">
            <div>
              <h4 className="guide-subtitle">Good to know</h4>
              <ul className="guide-tips">
                <li>
                  Pinning extra items is safe. The board tracks key clues
                  separately, so extra cards do not block review.
                </li>
                <li>
                  Use Hints in the bottom-right corner if you are stuck. Each
                  case has one hint per key clue.
                </li>
                <li>
                  You can drag pinned cards to tidy the board, remove one marker
                  line with × in Red Marker mode, or clear all marker lines and
                  draw the chain again. Clearing lines does not remove pinned
                  clues.
                </li>
                <li>
                  The case timer runs only while the phone is open. Progress is
                  saved in this browser after each pin, line, and ending.
                </li>
              </ul>
            </div>
            <div>
              <h4 className="guide-subtitle">Controls</h4>
              <ul className="guide-tips">
                <li>
                  <strong>Mouse or touch:</strong> tap apps, rows, clues, and
                  tool buttons. Drag cards with the Cursor tool.
                </li>
                <li>
                  <strong>Keyboard:</strong> Tab moves between controls. Enter
                  or Space activates a tool, row, or clue. Escape closes Hints.
                </li>
                <li>
                  <strong>Changing cases:</strong> use the case rail beside the
                  pinboard, or return to Main Menu and pick a file from the
                  docket.
                </li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            className="btn-primary home-guide-done"
            onClick={() => setPanel(null)}
          >
            Got it
          </button>
        </section>
      )}

      {panel === "settings" && (
        <section
          className="home-panel home-settings"
          id="settings"
          aria-label="Settings"
        >
          <div className="home-panel-head">
            <div>
              <p className="home-kicker">Desk preferences</p>
              <h3 className="home-panel-title">Settings</h3>
            </div>
            <button
              type="button"
              className="home-panel-close"
              onClick={() => setPanel(null)}
            >
              Close settings
            </button>
          </div>

          <div className="home-setting-row home-setting-row-master">
            <div>
              <span className="home-setting-label">All sounds</span>
              <span className="home-setting-hint">
                One master switch for the room music and all interaction
                sounds. The same control sits beside Main Menu during a case.
              </span>
            </div>
            <button
              type="button"
              className="home-setting-btn"
              aria-pressed={allSoundOn}
              onClick={onToggleAllSound}
            >
              {allSoundOn ? "All Sounds: On" : "All Sounds: Off"}
            </button>
          </div>

          <div className="home-setting-row">
            <div>
              <span className="home-setting-label">Music</span>
              <span className="home-setting-hint">
                Quiet noir ambient loop. Starts after your first click and
                fades out when switched off.
              </span>
            </div>
            <div className="home-setting-controls">
              <button
                type="button"
                className="home-setting-btn"
                aria-pressed={musicEnabled}
                onClick={onToggleMusic}
              >
                {musicEnabled ? "Music: On" : "Music: Off"}
              </button>
              <label className="home-setting-volume">
                <span className="home-setting-volume-label">Volume</span>
                <input
                  type="range"
                  className="home-setting-range"
                  min="0"
                  max="100"
                  step="5"
                  value={Math.round(musicVolume * 100)}
                  aria-label="Music volume"
                  onChange={(e) =>
                    onMusicVolumeChange(Number(e.target.value) / 100)
                  }
                />
                <span className="home-setting-value">
                  {Math.round(musicVolume * 100)}%
                </span>
              </label>
            </div>
          </div>

          <div className="home-setting-row">
            <div>
              <span className="home-setting-label">Sound effects</span>
              <span className="home-setting-hint">
                Tap feedback, pin and paper sounds, page turns, keypad taps,
                passcode deny, and unlock chimes.
              </span>
            </div>
            <div className="home-setting-controls">
              <button
                type="button"
                className="home-setting-btn"
                aria-pressed={sfxEnabled}
                onClick={onToggleSfx}
              >
                {sfxEnabled ? "Effects: On" : "Effects: Off"}
              </button>
              <label className="home-setting-volume">
                <span className="home-setting-volume-label">Volume</span>
                <input
                  type="range"
                  className="home-setting-range"
                  min="0"
                  max="100"
                  step="5"
                  value={Math.round(sfxVolume * 100)}
                  aria-label="Sound effects volume"
                  onChange={(e) =>
                    onSfxVolumeChange(Number(e.target.value) / 100)
                  }
                />
                <span className="home-setting-value">
                  {Math.round(sfxVolume * 100)}%
                </span>
              </label>
            </div>
          </div>

          <div className="home-setting-row">
            <div>
              <span className="home-setting-label">Saved progress</span>
              <span className="home-setting-hint">
                Clear all case progress, pinned clues, lines, and timers. This
                cannot be undone.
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

          <div className="home-setting-row">
            <div>
              <span className="home-setting-label">Storage</span>
              <span className="home-setting-hint">
                {storageAvailable
                  ? "Progress is saved in this browser with localStorage. No account or network connection is needed."
                  : "Storage is blocked in this browser session. Your progress will be lost on refresh."}
              </span>
            </div>
            <span
              className={`home-storage-pill${
                storageAvailable ? "" : " warning"
              }`}
            >
              {storageAvailable ? "Saving locally" : "Not saving"}
            </span>
          </div>
        </section>
      )}

      <footer className="home-footer">
        <span>After the Tone</span>
        <span>Local browser mystery · No accounts · No downloads</span>
      </footer>
    </main>
  );
}
