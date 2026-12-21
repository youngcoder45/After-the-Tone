import React, { useMemo, useState } from "react";
import { MailEntry, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface MailAppProps {
  emails: MailEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function MailApp({
  emails,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: MailAppProps) {
  const [selectedMail, setSelectedMail] = useState<MailEntry | null>(null);
  const [query, setQuery] = useState("");

  const filteredMail = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return emails;
    return emails.filter(
      (mail) =>
        mail.from.toLowerCase().includes(needle) ||
        mail.subject.toLowerCase().includes(needle) ||
        mail.preview.toLowerCase().includes(needle) ||
        mail.body.some((line) => line.toLowerCase().includes(needle))
    );
  }, [emails, query]);

  if (selectedMail) {
    const clueId = selectedMail.evidenceId ?? selectedMail.id;
    const isHighlighted = discoveredEvidence.includes(clueId);
    const canHighlight = toolMode === "highlighter";

    const handlePin = () => {
      if (canHighlight) {
        onRecordEvidence(clueId);
      }
    };

    return (
      <div className="app-view-enter">
        <div className="app-header mail-header">
          <button
            type="button"
            className="app-back-btn mail-accent"
            onClick={() => setSelectedMail(null)}
          >
            <BackArrowIcon />
            Inbox
          </button>
          <div className="app-header-center">
            <span className="app-header-kicker">Mail</span>
            <h1 className="app-title">Message</h1>
          </div>
        </div>
        <div className="screen-body mail-body">
          <article
            className={`mail-reader-card clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={canHighlight ? `Pin email: ${selectedMail.subject}` : undefined}
            onClick={handlePin}
            onKeyDown={canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined}
          >
            {isHighlighted && <CluePinBadge />}
            <h2 className="mail-reader-subject">{selectedMail.subject}</h2>
            <div className="mail-reader-sender">
              <span className="avatar-circle small" aria-hidden="true">
                {selectedMail.from.slice(0, 1).toUpperCase()}
              </span>
              <div className="mail-reader-meta">
                <div>
                  <span className="mail-meta-label">From:</span> {selectedMail.from}
                </div>
                <div>
                  <span className="mail-meta-label">Received:</span>{" "}
                  {selectedMail.time}
                </div>
              </div>
            </div>
            <div className="note-detail-body">
              {selectedMail.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
          <p className="mail-readonly-note">
            Read-only message from the recovered account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-view-enter">
      <div className="app-header mail-header">
        <button
          type="button"
          className="app-back-btn mail-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker">Mail</span>
          <h1 className="app-title">Inbox</h1>
        </div>
      </div>
      <div className="screen-body mail-body">
        <label className="app-search-wrap">
          <span className="visually-hidden">Search mail</span>
          <input
            type="search"
            className="app-search-input"
            placeholder="Search mail"
            aria-label="Search mail"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="mail-summary-row">
          <span className="mail-folder-pill">Inbox</span>
          <span className="mail-count">
            {filteredMail.length} {filteredMail.length === 1 ? "message" : "messages"}
          </span>
        </div>
        {filteredMail.length === 0 ? (
          <p className="app-empty-state">No messages match your search.</p>
        ) : (
          <div className="mail-list">
            {filteredMail.map((mail) => (
              <button
                key={mail.id}
                type="button"
                className="mail-row"
                onClick={() => setSelectedMail(mail)}
              >
                <span className="avatar-circle mail-avatar" aria-hidden="true">
                  {mail.from.slice(0, 1).toUpperCase()}
                </span>
                <span className="mail-row-main">
                  <span className="mail-row-top">
                    <span className="mail-row-from">{mail.from}</span>
                    <span className="mail-row-time">{mail.time}</span>
                  </span>
                  <span className="mail-row-subject">{mail.subject}</span>
                  <span className="mail-row-preview">{mail.preview}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
