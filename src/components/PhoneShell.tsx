import React, { useState } from "react";
import {
  AppId,
  CLUE_LABELS,
  ClueId,
  PHONE_OWNER,
  PHONE_STATUS_DATE,
  PHONE_STATUS_TIME,
} from "@/data/caseData";
import { REQUIRED_CLUES, hasAllClues } from "@/lib/gameState";
import {
  BatteryIcon,
  CalendarIcon,
  CheckIcon,
  MessagesIcon,
  MusicIcon,
  NotesIcon,
  PhotosIcon,
  SignalIcon,
} from "@/components/Icons";
import { MessagesApp } from "@/components/apps/MessagesApp";
import { NotesApp } from "@/components/apps/NotesApp";
import { PhotosApp } from "@/components/apps/PhotosApp";
import { CalendarApp } from "@/components/apps/CalendarApp";
import { MusicApp } from "@/components/apps/MusicApp";

interface PhoneShellProps {
  discoveredClues: ClueId[];
  storageAvailable: boolean;
  onDiscoverClue: (clue: ClueId) => void;
  onProceedToReview: () => void;
  onRestart: () => void;
}

const APP_ITEMS: { id: Exclude<AppId, "home">; label: string }[] = [
  { id: "messages", label: "Messages" },
  { id: "notes", label: "Notes" },
  { id: "photos", label: "Photos" },
  { id: "calendar", label: "Calendar" },
  { id: "music", label: "Music" },
];

function renderAppIcon(id: Exclude<AppId, "home">) {
  switch (id) {
    case "messages":
      return <MessagesIcon />;
    case "notes":
      return <NotesIcon />;
    case "photos":
      return <PhotosIcon />;
    case "calendar":
      return <CalendarIcon />;
    case "music":
      return <MusicIcon />;
  }
}

export function PhoneShell({
  discoveredClues,
  storageAvailable,
  onDiscoverClue,
  onProceedToReview,
  onRestart,
}: PhoneShellProps) {
  const [activeApp, setActiveApp] = useState<AppId>("home");
  const allFound = hasAllClues(discoveredClues);
  const foundCount = discoveredClues.length;

  return (
    <div className="phone-workspace">
      <section className="phone-device" aria-label="Mira Sen's phone">
        <div className="phone-screen">
          <header className="status-bar" aria-label="Phone status bar">
            <span>{PHONE_STATUS_TIME}</span>
            <div className="status-indicators">
              <span>No service</span>
              <SignalIcon />
              <BatteryIcon />
            </div>
          </header>

          {activeApp === "home" && (
            <div className="screen-body">
              <div className="home-header">
                <p className="home-date">{PHONE_STATUS_DATE}</p>
                <h1 className="home-owner">{PHONE_OWNER}&apos;s Phone</h1>
              </div>

              <div className="clue-progress-box" aria-live="polite">
                <div className="clue-progress-top">
                  <span className="clue-progress-label">Case progress</span>
                  <span className="clue-progress-count">
                    {foundCount} of {REQUIRED_CLUES.length} clues found
                  </span>
                </div>
                <div className="clue-pill-row">
                  {REQUIRED_CLUES.map((clue) => {
                    const isFound = discoveredClues.includes(clue);
                    return (
                      <div
                        key={clue}
                        className={`clue-status-item${isFound ? " found" : ""}`}
                      >
                        {isFound && <CheckIcon />}
                        <span>
                          {CLUE_LABELS[clue]}
                          {isFound ? ": Found" : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <nav aria-label="Phone apps">
                <div className="app-grid">
                  {APP_ITEMS.map((app) => {
                    const isClueApp =
                      app.id === "messages" ||
                      app.id === "notes" ||
                      app.id === "photos";
                    const isFound =
                      isClueApp && discoveredClues.includes(app.id as ClueId);

                    return (
                      <button
                        key={app.id}
                        type="button"
                        className="app-tile"
                        onClick={() => setActiveApp(app.id)}
                      >
                        {renderAppIcon(app.id)}
                        <span>{app.label}</span>
                        {isFound && (
                          <span className="app-tile-badge">Found</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </nav>

              <div
                className={`home-review-panel${allFound ? " ready" : ""}`}
              >
                <p className="home-review-text">
                  {allFound
                    ? "You have found all three clues. You can now review what you discovered and decide how to reply."
                    : `Explore the apps to find ${
                        REQUIRED_CLUES.length - foundCount
                      } more clue${
                        REQUIRED_CLUES.length - foundCount === 1 ? "" : "s"
                      } before deciding how to respond.`}
                </p>
                <button
                  type="button"
                  className="btn-phone-primary"
                  disabled={!allFound}
                  onClick={onProceedToReview}
                >
                  Review what you found
                </button>
              </div>
            </div>
          )}

          {activeApp === "messages" && (
            <MessagesApp
              clueFound={discoveredClues.includes("messages")}
              onDiscoverClue={() => onDiscoverClue("messages")}
              onBackHome={() => setActiveApp("home")}
            />
          )}

          {activeApp === "notes" && (
            <NotesApp
              onDiscoverClue={() => onDiscoverClue("notes")}
              onBackHome={() => setActiveApp("home")}
            />
          )}

          {activeApp === "photos" && (
            <PhotosApp
              onDiscoverClue={() => onDiscoverClue("photos")}
              onBackHome={() => setActiveApp("home")}
            />
          )}

          {activeApp === "calendar" && (
            <CalendarApp onBackHome={() => setActiveApp("home")} />
          )}

          {activeApp === "music" && (
            <MusicApp onBackHome={() => setActiveApp("home")} />
          )}

          <nav className="phone-nav-bar" aria-label="Phone navigation">
            <button
              type="button"
              className="nav-home-btn"
              onClick={() => setActiveApp("home")}
              disabled={activeApp === "home"}
            >
              Home
            </button>
            <button
              type="button"
              className="nav-review-btn"
              disabled={!allFound}
              onClick={onProceedToReview}
            >
              Review ({foundCount}/3)
            </button>
          </nav>
        </div>
      </section>

      <footer className="workspace-footer">
        <span>
          {storageAvailable
            ? "Progress is saved in this browser."
            : "Storage unavailable: refreshing restarts the case."}
        </span>
        <button
          type="button"
          className="footer-reset-btn"
          onClick={onRestart}
        >
          Restart case
        </button>
      </footer>
    </div>
  );
}
