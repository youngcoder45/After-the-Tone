import React, { useState } from "react";
import { PhotoEntry, ToolMode } from "@/data/levelsData";
import { BackArrowIcon, PhotoIllustration } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface PhotosAppProps {
  photos: PhotoEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function PhotosApp({
  photos,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: PhotosAppProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoEntry | null>(null);

  if (selectedPhoto) {
    const clueId = selectedPhoto.evidenceId ?? selectedPhoto.id;
    const isHighlighted = discoveredEvidence.includes(clueId);
    const canHighlight = toolMode === "highlighter";

    const handlePin = () => {
      if (canHighlight) {
        onRecordEvidence(clueId);
      }
    };

    return (
      <div className="app-view-enter">
        <div className="app-header photos-dark-header">
          <button
            type="button"
            className="app-back-btn photos-dark-back"
            onClick={() => setSelectedPhoto(null)}
          >
            <BackArrowIcon />
            Library
          </button>
          <h1 className="app-title photos-dark-title">
            {selectedPhoto.takenAt}
          </h1>
        </div>
        <div className="screen-body photos-dark-body">
          <div
            className={`photo-viewer-frame clue-target${
              canHighlight ? " highlight-target" : ""
            }${isHighlighted ? " is-highlighted-dark" : ""}`}
            role={canHighlight ? "button" : undefined}
            tabIndex={canHighlight ? 0 : undefined}
            aria-label={canHighlight ? `Pin photo: ${selectedPhoto.title}` : undefined}
            onClick={handlePin}
            onKeyDown={canHighlight ? (e) => clueKeyDown(e, handlePin) : undefined}
          >
            <PhotoIllustration photo={selectedPhoto} />
            {isHighlighted && <CluePinBadge dark />}
          </div>
          <div className="photo-exif-bar">
            <h2 className="photo-exif-title">{selectedPhoto.title}</h2>
            <p className="photo-exif-caption">{selectedPhoto.caption}</p>
            <div className="photo-exif-specs">
              <span>28mm</span>
              <span>f/2.0</span>
              <span>ISO 800</span>
              <span>4032 × 3024</span>
            </div>
          </div>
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
        <h1 className="app-title">Photos</h1>
      </div>
      <div className="screen-body">
        <div className="photos-subbar">
          <span>Recents</span>
          <span>{photos.length} Items</span>
        </div>
        <div className="photo-grid">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="photo-thumb-btn"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="photo-thumb-frame">
                <PhotoIllustration photo={photo} />
              </div>
              <span className="photo-thumb-title">{photo.title}</span>
              <span className="photo-thumb-date">{photo.takenAt}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
