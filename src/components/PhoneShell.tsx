import React, { useState } from "react";
import { APP_META, AppId, LevelConfig } from "@/data/levelsData";
import {
  BatteryIcon,
  SignalIcon,
  WifiIcon,
} from "@/components/Icons";
import { MessagesApp } from "@/components/apps/MessagesApp";
import { NotesApp } from "@/components/apps/NotesApp";
import { PhotosApp } from "@/components/apps/PhotosApp";
import { CalendarApp } from "@/components/apps/CalendarApp";
import { MusicApp } from "@/components/apps/MusicApp";
import { MailApp } from "@/components/apps/MailApp";
import { MapsApp } from "@/components/apps/MapsApp";
import { VoiceMemosApp } from "@/components/apps/VoiceMemosApp";
import { FilesApp } from "@/components/apps/FilesApp";

interface PhoneShellProps {
  levelConfig: LevelConfig;
  allEvidenceFound: boolean;
  onAppOpened: () => void;
  onRecordEvidence: (evidenceId: string) => void;
  onProceedToReview: () => void;
}

export function PhoneShell({
  levelConfig,
  allEvidenceFound,
  onAppOpened,
  onRecordEvidence,
  onProceedToReview,
}: PhoneShellProps) {
  const [activeApp, setActiveApp] = useState<AppId>("home");

  const handleOpenApp = (appId: Exclude<AppId, "home">) => {
    setActiveApp(appId);
    onAppOpened();
  };

  return (
    <section
      className="phone-device"
      aria-label={`${levelConfig.owner}'s phone`}
    >
      {/* Side hardware buttons */}
      <span className="hw-btn hw-vol-up" aria-hidden="true" />
      <span className="hw-btn hw-vol-down" aria-hidden="true" />
      <span className="hw-btn hw-power" aria-hidden="true" />

      <div className="phone-screen">
        {/* Realistic status bar with camera pill */}
        <header className="status-bar" aria-label="Phone status bar">
          <span className="status-time">{levelConfig.statusTime}</span>
          <span className="dynamic-pill" aria-hidden="true">
            <span className="pill-camera" />
          </span>
          <div className="status-indicators">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </header>

        {activeApp === "home" && (
          <div
            className="home-wallpaper-screen"
            style={{
              backgroundImage: "url('/images/wallpaper.jpg')",
            }}
          >
            <div className="home-clock-widget">
              <p className="home-clock-date">{levelConfig.statusDate}</p>
              <p className="home-clock-time">{levelConfig.statusTime}</p>
              <p className="home-clock-owner">
                {levelConfig.owner} · {levelConfig.carrierText}
              </p>
            </div>

            <nav className="home-app-area" aria-label="Phone apps">
              <div className="app-icon-grid">
                {levelConfig.apps.map((appId) => {
                  const meta = APP_META[appId];
                  return (
                    <button
                      key={appId}
                      type="button"
                      className="app-icon-btn"
                      onClick={() => handleOpenApp(appId)}
                    >
                      <span className="app-icon-squircle">
                        <img
                          src={meta.iconPath}
                          alt=""
                          width={58}
                          height={58}
                          className="app-icon-img"
                        />
                      </span>
                      <span className="app-icon-label">{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="home-dock">
              <button
                type="button"
                className={`dock-review-btn${allEvidenceFound ? " ready" : ""}`}
                disabled={!allEvidenceFound}
                onClick={onProceedToReview}
              >
                {allEvidenceFound
                  ? "Review what you found"
                  : "Explore apps to continue"}
              </button>
            </div>
          </div>
        )}

        {activeApp === "messages" && (
          <MessagesApp
            threads={levelConfig.messages}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "notes" && (
          <NotesApp
            notes={levelConfig.notes}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "photos" && (
          <PhotosApp
            photos={levelConfig.photos}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "calendar" && (
          <CalendarApp
            events={levelConfig.calendar}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "music" && (
          <MusicApp
            playlistTitle={levelConfig.music.title}
            playlistSubtitle={levelConfig.music.subtitle}
            tracks={levelConfig.music.tracks}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "mail" && levelConfig.mail && (
          <MailApp
            emails={levelConfig.mail}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "maps" && levelConfig.maps && (
          <MapsApp
            pins={levelConfig.maps}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "voicememos" && levelConfig.voicememos && (
          <VoiceMemosApp
            memos={levelConfig.voicememos}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp === "files" && levelConfig.files && (
          <FilesApp
            files={levelConfig.files}
            onRecordEvidence={onRecordEvidence}
            onBackHome={() => setActiveApp("home")}
          />
        )}

        {activeApp !== "home" && (
          <nav className="phone-nav-bar" aria-label="Phone navigation">
            <button
              type="button"
              className="nav-home-btn"
              onClick={() => setActiveApp("home")}
            >
              Home
            </button>
            <button
              type="button"
              className="nav-review-btn"
              disabled={!allEvidenceFound}
              onClick={onProceedToReview}
            >
              Review findings
            </button>
          </nav>
        )}

        <div className="home-indicator-strip" aria-hidden="true">
          <span className="home-indicator-bar" />
        </div>
      </div>
    </section>
  );
}
