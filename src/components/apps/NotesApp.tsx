import React, { useState } from "react";
import { NOTES_ENTRIES, NoteEntry } from "@/data/caseData";
import { BackArrowIcon } from "@/components/Icons";

interface NotesAppProps {
  onDiscoverClue: () => void;
  onBackHome: () => void;
}

export function NotesApp({ onDiscoverClue, onBackHome }: NotesAppProps) {
  const [selectedNote, setSelectedNote] = useState<NoteEntry | null>(null);

  const handleOpenNote = (note: NoteEntry) => {
    setSelectedNote(note);
    if (note.isClue) {
      onDiscoverClue();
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
          {selectedNote.isClue && (
            <div className="clue-banner" role="status">
              Clue recorded: Mira&apos;s fallback plan to meet Leela at the café.
            </div>
          )}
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
          {NOTES_ENTRIES.map((note) => (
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
