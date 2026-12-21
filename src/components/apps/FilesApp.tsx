import React, { useState } from "react";
import { FileEntry } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface FilesAppProps {
  files: FileEntry[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function FilesApp({
  files,
  onRecordEvidence,
  onBackHome,
}: FilesAppProps) {
  const [selectedFile, setSelectedFile] = useState<FileEntry | null>(null);

  const handleOpenFile = (file: FileEntry) => {
    setSelectedFile(file);
    if (file.evidenceId) {
      onRecordEvidence(file.evidenceId);
    }
  };

  if (selectedFile) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedFile(null)}
          >
            <BackArrowIcon />
            Files
          </button>
          <h1 className="app-title">Document</h1>
        </div>
        <div className="screen-body">
          <article className="note-detail">
            <h2 className="note-detail-title">{selectedFile.filename}</h2>
            <p className="note-detail-date">
              {selectedFile.size} · Modified {selectedFile.modifiedAt}
            </p>
            <div className="note-detail-body">
              {selectedFile.excerpt.map((line, index) => (
                <p key={index}>{line}</p>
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
        <h1 className="app-title">Files</h1>
      </div>
      <div className="screen-body">
        <div className="list-stack">
          {files.map((file) => (
            <button
              key={file.id}
              type="button"
              className="list-card-btn"
              onClick={() => handleOpenFile(file)}
            >
              <div className="list-card-top">
                <span className="list-card-title">{file.filename}</span>
                <span className="list-card-meta">{file.size}</span>
              </div>
              <p className="list-card-preview">{file.summary}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
