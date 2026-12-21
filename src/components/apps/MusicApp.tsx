import React from "react";
import { MUSIC_PLAYLIST } from "@/data/caseData";
import { BackArrowIcon } from "@/components/Icons";

interface MusicAppProps {
  onBackHome: () => void;
}

export function MusicApp({ onBackHome }: MusicAppProps) {
  return (
    <>
      <div className="app-header">
        <button type="button" className="app-back-btn" onClick={onBackHome}>
          <BackArrowIcon />
          Home
        </button>
        <h1 className="app-title">Music</h1>
      </div>
      <div className="screen-body">
        <div className="playlist-header">
          <h2 className="playlist-title">{MUSIC_PLAYLIST.title}</h2>
          <p className="playlist-sub">{MUSIC_PLAYLIST.subtitle}</p>
        </div>
        <ul className="track-list" aria-label="Saved playlist tracks">
          {MUSIC_PLAYLIST.tracks.map((track) => (
            <li key={track.id} className="track-item">
              <div>
                <span className="track-title">{track.title}</span>
                <span className="track-artist">{track.artist}</span>
              </div>
              <span className="track-duration">{track.duration}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
