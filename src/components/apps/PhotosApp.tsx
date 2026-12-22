import React, { useMemo, useState } from "react";
import { PhotoEntry, ToolMode } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";
import { CluePinBadge, clueKeyDown } from "@/components/CluePin";

interface PhotosAppProps {
  photos: PhotoEntry[];
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

interface PhotoExifSpec {
  lens: string;
  aperture: string;
  iso: string;
  dimensions: string;
  camera: string;
}

const EXIF_BY_KIND: Record<PhotoEntry["graphicKind"], PhotoExifSpec> = {
  "train-window": {
    lens: "35mm",
    aperture: "f/2.0",
    iso: "ISO 1600",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "blue-box": {
    lens: "28mm",
    aperture: "f/2.8",
    iso: "ISO 400",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "harbor-fog": {
    lens: "40mm",
    aperture: "f/2.2",
    iso: "ISO 800",
    dimensions: "3840 × 2880",
    camera: "Phone 15 · Main",
  },
  "cargo-seal": {
    lens: "50mm",
    aperture: "f/2.8",
    iso: "ISO 1000",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Tele",
  },
  "ferry-board": {
    lens: "24mm",
    aperture: "f/4.0",
    iso: "ISO 320",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Ultra Wide",
  },
  "relay-cabinet": {
    lens: "28mm",
    aperture: "f/2.0",
    iso: "ISO 2000",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "blackwood-platform": {
    lens: "35mm",
    aperture: "f/1.8",
    iso: "ISO 3200",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "studio-mic": {
    lens: "50mm",
    aperture: "f/2.0",
    iso: "ISO 640",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Tele",
  },
  "brass-tag": {
    lens: "35mm",
    aperture: "f/2.2",
    iso: "ISO 500",
    dimensions: "3840 × 2880",
    camera: "Phone 15 · Main",
  },
  "greenhouse-floor": {
    lens: "28mm",
    aperture: "f/2.8",
    iso: "ISO 640",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "quarry-panel": {
    lens: "40mm",
    aperture: "f/2.8",
    iso: "ISO 800",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "wall-crack": {
    lens: "28mm",
    aperture: "f/2.0",
    iso: "ISO 1250",
    dimensions: "4032 × 3024",
    camera: "Phone 15 · Main",
  },
  "flight-case": {
    lens: "35mm",
    aperture: "f/2.5",
    iso: "ISO 400",
    dimensions: "3840 × 2880",
    camera: "Phone 15 · Main",
  },
};

function groupLabel(takenAt: string): string {
  return takenAt.startsWith("Today") ? "Today" : "Earlier this week";
}

export function PhotosApp({
  photos,
  toolMode,
  discoveredEvidence,
  onRecordEvidence,
  onBackHome,
}: PhotosAppProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedIndex = selectedId
    ? photos.findIndex((item) => item.id === selectedId)
    : -1;
  const selectedPhoto = selectedIndex >= 0 ? photos[selectedIndex] : null;

  const groups = useMemo(() => {
    const map = new Map<string, PhotoEntry[]>();
    photos.forEach((photo) => {
      const key = groupLabel(photo.takenAt);
      map.set(key, [...(map.get(key) ?? []), photo]);
    });
    return Array.from(map.entries());
  }, [photos]);

  if (selectedPhoto) {
    const clueId = selectedPhoto.evidenceId ?? selectedPhoto.id;
    const isHighlighted = discoveredEvidence.includes(clueId);
    const canHighlight = toolMode === "highlighter";
    const specs = EXIF_BY_KIND[selectedPhoto.graphicKind];
    const canGoPrev = selectedIndex > 0;
    const canGoNext = selectedIndex < photos.length - 1;

    const handlePin = () => {
      if (canHighlight) {
        onRecordEvidence(clueId);
      }
    };

    const goTo = (index: number) => {
      const next = photos[index];
      if (next) setSelectedId(next.id);
    };

    return (
      <div className="app-view-enter photos-app">
        <div className="app-header photos-dark-header">
          <button
            type="button"
            className="app-back-btn photos-dark-back"
            onClick={() => setSelectedId(null)}
          >
            <BackArrowIcon />
            Library
          </button>
          <div className="app-header-center">
            <span className="app-header-kicker photos-dark-kicker">
              {selectedIndex + 1} of {photos.length}
            </span>
            <h1 className="app-title photos-dark-title">{selectedPhoto.takenAt}</h1>
          </div>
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
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.altText}
              className="photo-viewer-img"
              draggable={false}
            />
            {isHighlighted && <CluePinBadge dark />}
          </div>

          <div className="photo-viewer-nav">
            <button
              type="button"
              className="photo-nav-btn"
              disabled={!canGoPrev}
              onClick={() => goTo(selectedIndex - 1)}
              aria-label="Previous photo"
            >
              <span aria-hidden="true">‹</span> Previous
            </button>
            <button
              type="button"
              className="photo-nav-btn"
              disabled={!canGoNext}
              onClick={() => goTo(selectedIndex + 1)}
              aria-label="Next photo"
            >
              Next <span aria-hidden="true">›</span>
            </button>
          </div>

          <div className="photo-filmstrip" aria-label="Filmstrip">
            {photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className={`photo-filmstrip-btn${
                  idx === selectedIndex ? " active" : ""
                }`}
                aria-label={`Open photo ${idx + 1}: ${photo.title}`}
                aria-current={idx === selectedIndex ? "true" : undefined}
                onClick={() => goTo(idx)}
              >
                <img src={photo.image} alt="" loading="lazy" />
              </button>
            ))}
          </div>

          <div className="photo-exif-panel">
            <div className="photo-exif-heading">
              <div>
                <span className="photo-exif-kicker">Photo details</span>
                <h2 className="photo-exif-title">{selectedPhoto.title}</h2>
              </div>
              {isHighlighted && (
                <span className="photo-pinned-pill">Pinned to board</span>
              )}
            </div>
            <p className="photo-exif-caption">{selectedPhoto.caption}</p>
            <dl className="photo-exif-specs">
              <div>
                <dt>Camera</dt>
                <dd>{specs.camera}</dd>
              </div>
              <div>
                <dt>Lens</dt>
                <dd>{specs.lens}</dd>
              </div>
              <div>
                <dt>Aperture</dt>
                <dd>{specs.aperture}</dd>
              </div>
              <div>
                <dt>Sensitivity</dt>
                <dd>{specs.iso}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{specs.dimensions}</dd>
              </div>
              <div>
                <dt>Taken</dt>
                <dd>{selectedPhoto.takenAt}</dd>
              </div>
            </dl>
            {canHighlight && !isHighlighted && (
              <button
                type="button"
                className="photo-pin-action"
                onClick={handlePin}
              >
                Pin this photo to the evidence board
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-view-enter photos-app">
      <div className="app-header photos-light-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker">Camera roll</span>
          <h1 className="app-title">Photos</h1>
        </div>
      </div>
      <div className="screen-body photos-body">
        <div className="photos-summary-row">
          <div>
            <span className="photos-summary-kicker">Library</span>
            <p className="photos-summary-count">
              {photos.length} items · {groups.length}{" "}
              {groups.length === 1 ? "day" : "days"}
            </p>
          </div>
          <span className="photos-sync-pill">On this phone</span>
        </div>

        {groups.map(([label, items]) => (
          <section key={label} className="photo-group" aria-label={label}>
            <div className="photo-group-head">
              <h2 className="photo-group-title">{label}</h2>
              <span className="photo-group-count">{items.length} photos</span>
            </div>
            <div className="photo-grid">
              {items.map((photo) => {
                const clueId = photo.evidenceId ?? photo.id;
                const isPinned = discoveredEvidence.includes(clueId);
                return (
                  <button
                    key={photo.id}
                    type="button"
                    className="photo-thumb-btn"
                    onClick={() => setSelectedId(photo.id)}
                    aria-label={`Open photo: ${photo.title}${isPinned ? " (pinned)" : ""}`}
                  >
                    <span className="photo-thumb-frame">
                      <img
                        src={photo.image}
                        alt={photo.altText}
                        loading="lazy"
                        className="photo-thumb-img"
                      />
                      {isPinned && (
                        <span className="photo-thumb-pin" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </span>
                    <span className="photo-thumb-meta">
                      <span className="photo-thumb-title">{photo.title}</span>
                      <span className="photo-thumb-date">{photo.takenAt}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

      </div>
    </div>
  );
}
