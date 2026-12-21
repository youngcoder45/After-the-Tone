import React, { useState } from "react";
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
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedMail(null)}
          >
            <BackArrowIcon />
            Inbox
          </button>
          <h1 className="app-title">Message</h1>
        </div>
        <div className="screen-body">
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
            <div className="mail-reader-meta">
              <div>
                <span className="mail-meta-label">From:</span> {selectedMail.from}
              </div>
              <div>
                <span className="mail-meta-label">Received:</span> {selectedMail.time}
              </div>
            </div>
            <div className="note-detail-body">
              {selectedMail.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="app-view-enter">
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Inbox</h1>
      </div>
      <div className="screen-body">
        <p className="notes-folder-meta">{emails.length} Messages</p>
        <div className="ios-list-group">
          {emails.map((mail) => (
            <button
              key={mail.id}
              type="button"
              className="ios-note-row"
              onClick={() => setSelectedMail(mail)}
            >
              <div className="list-card-top">
                <span className="list-card-title">{mail.from}</span>
                <span className="list-card-meta">{mail.time}</span>
              </div>
              <span className="mail-subject">{mail.subject}</span>
              <p className="list-card-preview">{mail.preview}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
