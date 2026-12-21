import React, { useState } from "react";
import { FileEntry, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface FilesAppProps {
  files: FileEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function FilesApp({
  files,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: FilesAppProps) {
  const [selectedFile, setSelectedFile] = useState<FileEntry | null>(null);

  if (selectedFile) {
    const clueId = selectedFile.evidenceId ?? selectedFile.id;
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
            onClick={() => setSelectedFile(null)}
          >
            <BackArrowIcon />
            Documents
          </button>
          <h1 className="app-title">PDF Viewer</h1>
        </div>
        <div className="screen-body files-viewer-bg">
          <article
            className={`pdf-page-sheet clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={canHighlight ? `Pin document: ${selectedFile.filename}` : undefined}
            onClick={handlePin}
            onKeyDown={canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined}
          >
            {isHighlighted && <CluePinBadge />}
            <div className="pdf-page-header">
              <span>{selectedFile.filename}</span>
              <span>{selectedFile.size}</span>
            </div>
            <div className="pdf-page-body">
              {selectedFile.excerpt.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
            <div className="pdf-page-footer">Page 1 of 1</div>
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
        <h1 className="app-title">Files</h1>
      </div>
      <div className="screen-body">
        <p className="files-breadcrumb">On My Phone &rsaquo; Documents</p>
        <div className="ios-list-group">
          {files.map((file) => (
            <button
              key={file.id}
              type="button"
              className="files-row-btn"
              onClick={() => setSelectedFile(file)}
            >
              <span className="pdf-badge" aria-hidden="true">
                PDF
              </span>
              <div className="ios-row-main">
                <div className="list-card-top">
                  <span className="list-card-title">{file.filename}</span>
                  <span className="list-card-meta">{file.size}</span>
                </div>
                <p className="list-card-preview">{file.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
