import React, { useMemo, useState } from "react";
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

function fileKind(filename: string): string {
  const ext = filename.split(".").pop()?.toUpperCase() ?? "FILE";
  return ext;
}

export function FilesApp({
  files,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: FilesAppProps) {
  const [selectedFile, setSelectedFile] = useState<FileEntry | null>(null);
  const [query, setQuery] = useState("");

  const filteredFiles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return files;
    return files.filter(
      (file) =>
        file.filename.toLowerCase().includes(needle) ||
        file.summary.toLowerCase().includes(needle) ||
        file.excerpt.some((line) => line.toLowerCase().includes(needle))
    );
  }, [files, query]);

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
        <div className="app-header files-header">
          <button
            type="button"
            className="app-back-btn files-accent"
            onClick={() => setSelectedFile(null)}
          >
            <BackArrowIcon />
            Documents
          </button>
          <div className="app-header-center">
            <span className="app-header-kicker">Files</span>
            <h1 className="app-title">Document viewer</h1>
          </div>
        </div>
        <div className="screen-body files-viewer-bg">
          <div className="pdf-toolbar" aria-hidden="true">
            <span className="pdf-toolbar-dot" />
            <span className="pdf-toolbar-dot" />
            <span className="pdf-toolbar-dot" />
            <span className="pdf-toolbar-name">{selectedFile.filename}</span>
          </div>
          <article
            className={`pdf-page-sheet clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={
              canHighlight ? `Pin document: ${selectedFile.filename}` : undefined
            }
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
            <div className="pdf-page-footer">
              Page 1 of 1 · Modified {selectedFile.modifiedAt}
            </div>
          </article>
          <p className="files-preview-note">
            Read-only preview. The full document is stored on the device.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-view-enter">
      <div className="app-header files-header">
        <button
          type="button"
          className="app-back-btn files-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker">On My Phone</span>
          <h1 className="app-title">Documents</h1>
        </div>
      </div>
      <div className="screen-body files-body">
        <label className="app-search-wrap">
          <span className="visually-hidden">Search documents</span>
          <input
            type="search"
            className="app-search-input"
            placeholder="Search documents"
            aria-label="Search documents"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="files-summary-row">
          <span className="files-breadcrumb">On My Phone / Documents</span>
          <span className="files-count">
            {filteredFiles.length} {filteredFiles.length === 1 ? "file" : "files"}
          </span>
        </div>
        {filteredFiles.length === 0 ? (
          <p className="app-empty-state">No documents match your search.</p>
        ) : (
          <div className="ios-list-group files-list-group">
            {filteredFiles.map((file) => (
              <button
                key={file.id}
                type="button"
                className="files-row-btn"
                onClick={() => setSelectedFile(file)}
              >
                <span className="pdf-badge" aria-hidden="true">
                  {fileKind(file.filename)}
                </span>
                <div className="ios-row-main">
                  <div className="list-card-top">
                    <span className="list-card-title">{file.filename}</span>
                    <span className="list-card-meta">{file.size}</span>
                  </div>
                  <p className="list-card-preview">{file.summary}</p>
                  <span className="files-row-meta">
                    Modified {file.modifiedAt}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
