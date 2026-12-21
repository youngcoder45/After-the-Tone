import React, { useState } from "react";
import { MailEntry } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MailAppProps {
  emails: MailEntry[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function MailApp({
  emails,
  onRecordEvidence,
  onBackHome,
}: MailAppProps) {
  const [selectedMail, setSelectedMail] = useState<MailEntry | null>(null);

  const handleOpenMail = (mail: MailEntry) => {
    setSelectedMail(mail);
    if (mail.evidenceId) {
      onRecordEvidence(mail.evidenceId);
    }
  };

  if (selectedMail) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedMail(null)}
          >
            <BackArrowIcon />
            Inbox
          </button>
          <h1 className="app-title">Mail</h1>
        </div>
        <div className="screen-body">
          <article className="note-detail">
            <h2 className="note-detail-title">{selectedMail.subject}</h2>
            <p className="note-detail-date">
              From: {selectedMail.from} · {selectedMail.time}
            </p>
            <div className="note-detail-body">
              {selectedMail.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Mail</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {emails.map((mail) => (
            <button
              key={mail.id}
              type="button"
              className="list-card-btn"
              onClick={() => handleOpenMail(mail)}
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
    </>
  );
}
