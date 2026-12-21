import React from "react";
import { PlaylistTrack } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MusicAppProps {
  playlistTitle: string;
  playlistSubtitle: string;
  tracks: PlaylistTrack[];
  onBackHome: () => void;
}

export function MusicApp({
  playlistTitle,
  playlistSubtitle,
  tracks,
  onBackHome,
}: MusicAppProps) {
  return (
    <div className="app-view-enter">
      <div className="app-header">
        <button
          type="button"
          className="app-back-btn music-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Library</h1>
      </div>
      <div className="screen-body">
        <div className="music-album-hero">
          <div className="music-cover-art" aria-hidden="true">
            <svg viewBox="0 0 80 80" width="76" height="76">
              <rect width="80" height="80" rx="8" fill="#2d2438" />
              <circle cx="40" cy="40" r="24" fill="#1b1622" stroke="#625175" strokeWidth="2" />
              <circle cx="40" cy="40" r="7" fill="#d9d5cc" />
            </svg>
          </div>
          <div>
            <span className="music-badge">OFFLINE PLAYLIST</span>
            <h2 className="playlist-title">{playlistTitle}</h2>
            <p className="playlist-sub">{playlistSubtitle}</p>
          </div>
        </div>
        <ul className="track-list" aria-label="Saved playlist tracks">
          {tracks.map((track, index) => (
            <li key={track.id} className="track-item">
              <div className="track-left">
                <span className="track-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="track-title">{track.title}</span>
                  <span className="track-artist">{track.artist}</span>
                </div>
              </div>
              <span className="track-duration">{track.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
