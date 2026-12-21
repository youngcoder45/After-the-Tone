import React, { useState } from "react";
import { NoteEntry } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface NotesAppProps {
  notes: NoteEntry[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function NotesApp({
  notes,
  onRecordEvidence,
  onBackHome,
}: NotesAppProps) {
  const [selectedNote, setSelectedNote] = useState<NoteEntry | null>(null);

  const handleOpenNote = (note: NoteEntry) => {
    setSelectedNote(note);
    if (note.evidenceId) {
      onRecordEvidence(note.evidenceId);
    }
  };

  if (selectedNote) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedNote(null)}
          >
            <BackArrowIcon />
            Notes
          </button>
          <h1 className="app-title">{selectedNote.title}</h1>
        </div>
        <div className="screen-body">
          <article className="note-detail">
            <h2 className="note-detail-title">{selectedNote.title}</h2>
            <p className="note-detail-date">{selectedNote.updatedAt}</p>
            <div className="note-detail-body">
              {selectedNote.body.map((paragraph, index) => (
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
        <h1 className="app-title">Notes</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {notes.map((note) => (
            <button
              key={note.id}
              type="button"
              className="list-card-btn"
              onClick={() => handleOpenNote(note)}
            >
              <div className="list-card-top">
                <span className="list-card-title">{note.title}</span>
                <span className="list-card-meta">{note.updatedAt}</span>
              </div>
              <p className="list-card-preview">{note.body[0]}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
