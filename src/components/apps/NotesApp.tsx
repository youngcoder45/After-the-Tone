import React, { useState } from "react";
import { NoteEntry, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface NotesAppProps {
  notes: NoteEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function NotesApp({
  notes,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: NotesAppProps) {
  const [selectedNote, setSelectedNote] = useState<NoteEntry | null>(null);
  const [query, setQuery] = useState("");

  if (selectedNote) {
    const clueId = selectedNote.evidenceId ?? selectedNote.id;
    const isHighlighted = discoveredEvidence.includes(clueId);
    const canHighlight = toolMode === "highlighter";

    const handlePin = () => {
      if (canHighlight) {
        onRecordEvidence(clueId);
      }
    };

    return (
      <div className="app-view-enter">
        <div className="app-header notes-app-header">
          <button
            type="button"
            className="app-back-btn notes-accent"
            onClick={() => setSelectedNote(null)}
          >
            <BackArrowIcon />
            Notes
          </button>
          <h1 className="app-title">Note</h1>
        </div>
        <div className="screen-body notes-paper-bg">
          <article
            className={`notes-sheet clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={canHighlight ? `Pin note: ${selectedNote.title}` : undefined}
            onClick={handlePin}
            onKeyDown={canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined}
          >
            {isHighlighted && <CluePinBadge />}
            <p className="notes-sheet-date">{selectedNote.updatedAt}</p>
            <h2 className="notes-sheet-title">{selectedNote.title}</h2>
            <div className="notes-sheet-body">
              {selectedNote.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    );
  }

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      n.body.some((b) => b.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <div className="app-view-enter">
      <div className="app-header notes-app-header">
        <button
          type="button"
          className="app-back-btn notes-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Notes</h1>
      </div>
      <div className="screen-body notes-paper-bg">
        <div className="app-search-wrap">
          <input
            type="search"
            className="app-search-input"
            placeholder="Search notes"
            aria-label="Search notes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <p className="notes-folder-meta">
          All iCloud · {filteredNotes.length} note
          {filteredNotes.length === 1 ? "" : "s"}
        </p>
        <div className="ios-list-group">
          {filteredNotes.length === 0 ? (
            <p className="app-empty-state">No matching notes.</p>
          ) : (
            filteredNotes.map((note) => (
              <button
                key={note.id}
                type="button"
                className="ios-note-row"
                onClick={() => setSelectedNote(note)}
              >
                <div className="list-card-top">
                  <span className="list-card-title">{note.title}</span>
                  <span className="list-card-meta">{note.updatedAt}</span>
                </div>
                <p className="list-card-preview">{note.body[0]}</p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
