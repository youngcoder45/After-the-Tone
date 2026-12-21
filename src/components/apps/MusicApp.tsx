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
          <h2 className="playlist-title">{playlistTitle}</h2>
          <p className="playlist-sub">{playlistSubtitle}</p>
        </div>
        <ul className="track-list" aria-label="Saved playlist tracks">
          {tracks.map((track) => (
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
