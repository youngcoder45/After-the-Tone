import React, { useState } from "react";
import { PHOTOS_ENTRIES, PhotoEntry } from "@/data/caseData";
import {
  BackArrowIcon,
  BlueBoxIllustration,
  TrainWindowIllustration,
} from "@/components/Icons";

interface PhotosAppProps {
  onDiscoverClue: () => void;
  onBackHome: () => void;
}

function PhotoGraphic({ photo }: { photo: PhotoEntry }) {
  if (photo.id === "photo-box") {
    return <BlueBoxIllustration altText={photo.altText} />;
  }
  return <TrainWindowIllustration altText={photo.altText} />;
}

export function PhotosApp({ onDiscoverClue, onBackHome }: PhotosAppProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoEntry | null>(null);

  const handleOpenPhoto = (photo: PhotoEntry) => {
    setSelectedPhoto(photo);
    if (photo.isClue) {
      onDiscoverClue();
    }
  };

  if (selectedPhoto) {
    return (
      <>
        <div className="app-header">
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setSelectedPhoto(null)}
          >
            <BackArrowIcon />
            Photos
          </button>
          <h1 className="app-title">{selectedPhoto.title}</h1>
        </div>
        <div className="screen-body">
          <div className="photo-detail-card">
            <div className="photo-detail-svg">
              <PhotoGraphic photo={selectedPhoto} />
            </div>
            <h2 className="photo-detail-title">{selectedPhoto.title}</h2>
            <p className="photo-detail-caption">
              {selectedPhoto.takenAt}. {selectedPhoto.caption}
            </p>
          </div>
          {selectedPhoto.isClue && (
            <div className="clue-banner" role="status">
              Clue recorded: Photo of the blue box labeled &quot;Negatives — Projection Room&quot;.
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
        <h1 className="app-title">Photos</h1>
      </div>
      <div className="screen-body">
        <div className="photo-grid">
          {PHOTOS_ENTRIES.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="photo-thumb-btn"
              onClick={() => handleOpenPhoto(photo)}
            >
              <div className="photo-thumb-frame">
                <PhotoGraphic photo={photo} />
              </div>
              <span className="photo-thumb-title">{photo.title}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
