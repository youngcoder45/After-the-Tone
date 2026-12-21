import React, { useState } from "react";
import { PhotoEntry } from "@/data/levelsData";
import { BackArrowIcon, PhotoIllustration } from "@/components/Icons";

interface PhotosAppProps {
  photos: PhotoEntry[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

export function PhotosApp({
  photos,
  onRecordEvidence,
  onBackHome,
}: PhotosAppProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoEntry | null>(null);

  const handleOpenPhoto = (photo: PhotoEntry) => {
    setSelectedPhoto(photo);
    if (photo.evidenceId) {
      onRecordEvidence(photo.evidenceId);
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
              <PhotoIllustration photo={selectedPhoto} />
            </div>
            <h2 className="photo-detail-title">{selectedPhoto.title}</h2>
            <p className="photo-detail-caption">
              {selectedPhoto.takenAt}. {selectedPhoto.caption}
            </p>
          </div>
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
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="photo-thumb-btn"
              onClick={() => handleOpenPhoto(photo)}
            >
              <div className="photo-thumb-frame">
                <PhotoIllustration photo={photo} />
              </div>
              <span className="photo-thumb-title">{photo.title}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
