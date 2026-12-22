import React, { useEffect, useMemo, useRef, useState } from "react";
import { APP_META, AppId, LevelConfig, ToolMode } from "@/data/levelsData";
import {
  BatteryIcon,
  SignalIcon,
  WifiIcon,
} from "@/components/Icons";
import { APP_RENDERERS } from "@/components/apps/appRegistry";

interface PhoneShellProps {
  levelConfig: LevelConfig;
  toolMode: ToolMode;
  discoveredEvidence: string[];
  phoneUnlocked: boolean;
  pinAttempts: number;
  onUnlockPhone: () => void;
  onPinAttemptFailed: () => void;
  onAppOpened: (appId: string) => void;
  onDenySound: () => void;
  onPageTurnSound: () => void;
  onRecordEvidence: (evidenceId: string) => void;
}

function parseClockMinutes(value: string): number {
  const [hours, minutes] = value.split(":").map((part) => Number(part));
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return 0;
  return ((hours % 24) + 24) % 24 * 60 + ((minutes % 60) + 60) % 60;
}

function formatClockMinutes(total: number): string {
  const normalized = ((total % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

const LOCK_KIND_META: Record<
  LevelConfig["lockScreen"]["notifications"][number]["kind"],
  { label: string; icon: string }
> = {
  message: { label: "Messages", icon: APP_META.messages.iconPath },
  mail: { label: "Mail", icon: APP_META.mail.iconPath },
  voicemail: { label: "Voice Memos", icon: APP_META.voicememos.iconPath },
  calendar: { label: "Calendar", icon: APP_META.calendar.iconPath },
  reminder: { label: "Reminders", icon: APP_META.notes.iconPath },
};

const WALLPAPER_URL = "url('/images/wallpaper-noir.jpg')";

export function PhoneShell({
  levelConfig,
  toolMode,
  discoveredEvidence,
  phoneUnlocked,
  pinAttempts,
  onUnlockPhone,
  onPinAttemptFailed,
  onAppOpened,
  onDenySound,
  onPageTurnSound,
  onRecordEvidence,
}: PhoneShellProps) {
  const [activeApp, setActiveApp] = useState<AppId>("home");
  const [showKeypad, setShowKeypad] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [shaking, setShaking] = useState(false);
  const shakeTimerRef = useRef<number | null>(null);

  const baseMinutes = useMemo(
    () => parseClockMinutes(levelConfig.statusTime),
    [levelConfig.statusTime]
  );
  const [clockMinutes, setClockMinutes] = useState(baseMinutes);

  // The recovered phone clock advances one minute every 30 seconds.
  useEffect(() => {
    setClockMinutes(baseMinutes);
    const interval = window.setInterval(() => {
      setClockMinutes((prev) => (prev + 1) % 1440);
    }, 30000);
    return () => window.clearInterval(interval);
  }, [baseMinutes]);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phoneUnlocked) {
      setShowKeypad(false);
      setPinInput("");
      setPinError("");
    }
  }, [phoneUnlocked]);

  const clockLabel = formatClockMinutes(clockMinutes);
  const passcode = levelConfig.lockScreen.passcode;

  const triggerShake = () => {
    setShaking(false);
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
    }
    window.setTimeout(() => setShaking(true), 10);
    shakeTimerRef.current = window.setTimeout(() => setShaking(false), 430);
  };

  const handleDigit = (digit: string) => {
    if (pinInput.length >= passcode.length) return;
    setPinError("");
    const next = pinInput + digit;
    if (next.length < passcode.length) {
      setPinInput(next);
      return;
    }
    if (next === passcode) {
      setPinInput("");
      onUnlockPhone();
      return;
    }
    setPinInput("");
    const nextAttempts = pinAttempts + 1;
    setPinError(
      nextAttempts >= 2
        ? "Incorrect passcode. Check the hint below."
        : "Incorrect passcode. Try again."
    );
    triggerShake();
    onDenySound();
    onPinAttemptFailed();
  };

  const handleBackspace = () => {
    setPinError("");
    setPinInput((prev) => prev.slice(0, -1));
  };

  const handleCancelKeypad = () => {
    setPinInput("");
    setPinError("");
    setShowKeypad(false);
  };

  const handleOpenApp = (appId: Exclude<AppId, "home">) => {
    onPageTurnSound();
    setActiveApp(appId);
    onAppOpened(appId);
  };

  const handleGoHome = () => {
    onPageTurnSound();
    setActiveApp("home");
  };

  const isHighlightMode = toolMode === "highlighter";
  const renderActiveApp =
    activeApp === "home" ? null : APP_RENDERERS[activeApp];

  return (
    <section
      className={`phone-device${isHighlightMode ? " highlighter-cursor" : ""}`}
      aria-label={`${levelConfig.owner}'s phone`}
    >
      <span className="hw-btn hw-vol-up" aria-hidden="true" />
      <span className="hw-btn hw-vol-down" aria-hidden="true" />
      <span className="hw-btn hw-power" aria-hidden="true" />

      <div className="phone-screen">
        <header className="status-bar" aria-label="Phone status bar">
          <span className="status-time">{clockLabel}</span>
          <span className="dynamic-pill" aria-hidden="true">
            <span className="pill-camera" />
          </span>
          <div className="status-indicators">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </header>

        {!phoneUnlocked ? (
          <div
            className="phone-lock-screen"
            style={{
              backgroundImage: WALLPAPER_URL,
            }}
          >
            {!showKeypad ? (
              <>
                <div className="home-clock-widget lock-clock-widget">
                  <p className="home-clock-date">{levelConfig.statusDate}</p>
                  <p className="home-clock-time">{clockLabel}</p>
                  <p className="home-clock-owner">
                    {levelConfig.owner} · {levelConfig.carrierText}
                  </p>
                </div>

                <div className="lock-center-bar">
                  <span className="lock-center-title">Notification Center</span>
                  <span className="lock-center-count">
                    {levelConfig.lockScreen.notifications.length} new
                  </span>
                </div>

                <div
                  className="lock-notifications"
                  aria-label="Lock screen notifications"
                >
                  {levelConfig.lockScreen.notifications.map((note) => {
                    const kindMeta = LOCK_KIND_META[note.kind];
                    return (
                      <div key={note.id} className="lock-notification">
                        <span className="lock-notif-icon" aria-hidden="true">
                          <img
                            src={kindMeta.icon}
                            alt=""
                            width={30}
                            height={30}
                          />
                        </span>
                        <div className="lock-notif-body">
                          <div className="lock-notif-head">
                            <span className="lock-notif-app">
                              {kindMeta.label}
                            </span>
                            <span className="lock-notif-time">{note.time}</span>
                          </div>
                          <span className="lock-notif-title">{note.title}</span>
                          <span className="lock-notif-detail">{note.detail}</span>
                          {note.meta && (
                            <span className="lock-notif-meta">{note.meta}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="lock-wallpaper-clue">
                  {levelConfig.lockScreen.wallpaperClue}
                </p>

                <div className="lock-unlock-area">
                  <button
                    type="button"
                    className="lock-unlock-btn"
                    onClick={() => {
                      setPinInput("");
                      setPinError("");
                      setShowKeypad(true);
                    }}
                  >
                    Enter passcode
                  </button>
                </div>
              </>
            ) : (
              <div
                className={`lock-passcode-panel${shaking ? " shake" : ""}`}
              >
                <p className="lock-passcode-title">Enter Passcode</p>
                <p className="lock-passcode-sub">
                  {levelConfig.owner} · {passcode.length} digits
                </p>
                <div
                  className="lock-pin-dots"
                  role="img"
                  aria-label={`${pinInput.length} of ${passcode.length} digits entered`}
                >
                  {Array.from({ length: passcode.length }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`lock-pin-dot${
                        idx < pinInput.length ? " filled" : ""
                      }`}
                    />
                  ))}
                </div>
                <p
                  className="lock-error"
                  role="status"
                  aria-live="polite"
                >
                  {pinError}
                </p>
                <div
                  className="lock-keypad"
                  role="group"
                  aria-label="Numeric passcode keypad"
                >
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map(
                    (digit) => (
                      <button
                        key={digit}
                        type="button"
                        className="lock-key-btn"
                        aria-label={`Digit ${digit}`}
                        onClick={() => handleDigit(digit)}
                      >
                        {digit}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    className="lock-key-btn subtle"
                    onClick={handleCancelKeypad}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="lock-key-btn"
                    aria-label="Digit 0"
                    onClick={() => handleDigit("0")}
                  >
                    0
                  </button>
                  <button
                    type="button"
                    className="lock-key-btn subtle"
                    aria-label="Delete last digit"
                    onClick={handleBackspace}
                  >
                    Delete
                  </button>
                </div>
                {pinAttempts >= 2 && (
                  <p className="lock-hint">
                    Hint: {levelConfig.lockScreen.hint}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
            {activeApp === "home" && (
              <div
                className="home-wallpaper-screen"
                style={{
                  backgroundImage: WALLPAPER_URL,
                }}
              >
                <div className="home-clock-widget">
                  <p className="home-clock-date">{levelConfig.statusDate}</p>
                  <p className="home-clock-time">{clockLabel}</p>
                  <p className="home-clock-owner">
                    {levelConfig.owner} · {levelConfig.carrierText}
                  </p>
                </div>

                {isHighlightMode && (
                  <div className="highlighter-mode-strip" role="status">
                    Highlighter active: open an app, then click any item to pin
                    it
                  </div>
                )}

                <nav className="home-app-area" aria-label="Phone apps">
                  <div className="app-icon-grid">
                    {levelConfig.apps.map((appId) => {
                      const meta = APP_META[appId];
                      return (
                        <button
                          key={appId}
                          type="button"
                          className="app-icon-btn"
                          aria-label={`Open ${meta.label}`}
                          onClick={() => handleOpenApp(appId)}
                        >
                          <span className="app-icon-squircle">
                            <img
                              src={meta.iconPath}
                              alt=""
                              width={54}
                              height={54}
                              className="app-icon-img"
                            />
                          </span>
                          <span className="app-icon-label">{meta.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </nav>

              </div>
            )}

            {activeApp !== "home" && isHighlightMode && (
              <div className="highlighter-mode-strip app-strip" role="status">
                Highlighter active: click any item in this app to pin it
              </div>
            )}

            {renderActiveApp &&
              renderActiveApp({
                levelConfig,
                toolMode,
                discoveredEvidence,
                onRecordEvidence,
                onBackHome: handleGoHome,
              })}

            {activeApp !== "home" && (
              <nav className="phone-nav-bar" aria-label="Phone navigation">
                <button
                  type="button"
                  className="nav-home-btn"
                  onClick={handleGoHome}
                >
                  Home
                </button>
              </nav>
            )}
          </>
        )}

        <div className="home-indicator-strip" aria-hidden="true">
          <span className="home-indicator-bar" />
        </div>
      </div>
    </section>
  );
}
