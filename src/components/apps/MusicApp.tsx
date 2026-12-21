import React, { useMemo, useState } from "react";
import { Playlist, PlaylistTrack } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MusicAppProps {
  playlistTitle: string;
  playlistSubtitle: string;
  tracks: PlaylistTrack[];
  playlists?: Playlist[];
  onBackHome: () => void;
}

const COVER_VARIANTS = [
  { bg: "#2a2438", ring: "#5f5178", label: "#ded8cb" },
  { bg: "#1f3136", ring: "#4f7b78", label: "#e3ddd0" },
  { bg: "#33272a", ring: "#8a5d5b", label: "#eadfd2" },
  { bg: "#253049", ring: "#587099", label: "#dfe4ec" },
];

function CoverArt({ index, size = 78 }: { index: number; size?: number }) {
  const colors = COVER_VARIANTS[index % COVER_VARIANTS.length];
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className="music-cover-svg"
      aria-hidden="true"
    >
      <rect width="80" height="80" rx="10" fill={colors.bg} />
      <circle
        cx="40"
        cy="40"
        r="25"
        fill="none"
        stroke={colors.ring}
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="40"
        r="17"
        fill="none"
        stroke={colors.ring}
        strokeWidth="1"
        opacity="0.7"
      />
      <circle cx="40" cy="40" r="7" fill={colors.label} />
      <circle cx="40" cy="40" r="2" fill={colors.bg} />
      <path
        d="M14 18h12M14 23h7M54 58h12M60 63h6"
        stroke={colors.label}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function MusicApp({
  playlistTitle,
  playlistSubtitle,
  tracks,
  playlists = [],
  onBackHome,
}: MusicAppProps) {
  const library = useMemo<Playlist[]>(
    () => [
      {
        id: "saved-offline",
        title: playlistTitle,
        subtitle: playlistSubtitle,
        tracks,
      },
      ...playlists,
    ],
    [playlistTitle, playlistSubtitle, tracks, playlists]
  );

  const [selectedId, setSelectedId] = useState(library[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const selected =
    library.find((item) => item.id === selectedId) ?? library[0];
  const totalTracks = library.reduce((sum, item) => sum + item.tracks.length, 0);

  const filteredTracks = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!selected) return [];
    if (!needle) return selected.tracks;
    return selected.tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(needle) ||
        track.artist.toLowerCase().includes(needle)
    );
  }, [selected, query]);

  const moreTracks = useMemo(() => {
    if (!selected) return [];
    const needle = query.trim().toLowerCase();
    return library
      .filter((item) => item.id !== selected.id)
      .flatMap((item) =>
        item.tracks.map((track) => ({
          ...track,
          playlistId: item.id,
          playlistTitle: item.title,
        }))
      )
      .filter(
        (track) =>
          !needle ||
          track.title.toLowerCase().includes(needle) ||
          track.artist.toLowerCase().includes(needle) ||
          track.playlistTitle.toLowerCase().includes(needle)
      );
  }, [library, selected, query]);

  if (!selected) return null;
  const selectedIndex = library.findIndex((item) => item.id === selected.id);

  return (
    <div className="app-view-enter music-app">
      <div className="app-header music-dark-header">
        <button
          type="button"
          className="app-back-btn music-light-accent"
          onClick={onBackHome}
        >
          <BackArrowIcon />
          Home
        </button>
        <div className="app-header-center">
          <span className="app-header-kicker music-light-kicker">Music</span>
          <h1 className="app-title music-light-title">Library</h1>
        </div>
      </div>

      <div className="screen-body music-body">
        <div className="music-summary-row">
          <div>
            <span className="music-summary-kicker">Saved offline</span>
            <p className="music-summary-count">
              {library.length} playlists · {totalTracks} songs
            </p>
          </div>
          <span className="music-offline-pill">No signal needed</span>
        </div>

        <label className="app-search-wrap music-search-wrap">
          <span className="visually-hidden">Search this playlist</span>
          <svg
            className="music-search-icon"
            viewBox="0 0 20 20"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="8.5" cy="8.5" r="5.2" />
            <path d="M12.5 12.5L17 17" />
          </svg>
          <input
            type="search"
            className="app-search-input music-search-input"
            placeholder="Search this playlist"
            aria-label="Search this playlist"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <section aria-label="Playlists">
          <div className="music-section-head">
            <h2 className="music-section-title">Playlists</h2>
            <span className="music-section-count">{library.length} saved</span>
          </div>
          <div className="music-playlist-shelf">
            {library.map((item, idx) => {
              const isSelected = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`music-playlist-card${
                    isSelected ? " selected" : ""
                  }`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedId(item.id);
                    setQuery("");
                  }}
                >
                  <CoverArt index={idx} size={64} />
                  <span className="music-playlist-name">{item.title}</span>
                  <span className="music-playlist-meta">
                    {item.tracks.length} songs
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          className="music-album-hero"
          aria-label={`Playlist: ${selected.title}`}
        >
          <div className="music-cover-art">
            <CoverArt index={selectedIndex} size={92} />
          </div>
          <div className="music-hero-text">
            <span className="music-badge">Offline playlist</span>
            <h2 className="playlist-title">{selected.title}</h2>
            <p className="playlist-sub">{selected.subtitle}</p>
          </div>
        </section>

        <div className="music-section-head music-tracks-head">
          <h2 className="music-section-title">Tracks</h2>
          <span className="music-section-count">
            {filteredTracks.length} of {selected.tracks.length}
          </span>
        </div>

        {filteredTracks.length === 0 ? (
          <p className="app-empty-state music-empty">
            No tracks match &ldquo;{query.trim()}&rdquo; in this playlist.
          </p>
        ) : (
          <ol className="music-track-list" aria-label="Playlist tracks">
            {filteredTracks.map((track) => {
              const position =
                selected.tracks.findIndex((item) => item.id === track.id) + 1;
              return (
                <li key={track.id} className="music-track-row">
                  <span className="music-track-num" aria-hidden="true">
                    {String(position).padStart(2, "0")}
                  </span>
                  <span className="music-track-info">
                    <span className="music-track-title">{track.title}</span>
                    <span className="music-track-artist">{track.artist}</span>
                  </span>
                  <span className="music-track-duration">{track.duration}</span>
                </li>
              );
            })}
          </ol>
        )}

        {moreTracks.length > 0 && (
          <section aria-label="More songs from your library">
            <div className="music-section-head music-more-head">
              <h2 className="music-section-title">More from your library</h2>
              <span className="music-section-count">
                {moreTracks.length} songs
              </span>
            </div>
            <ol className="music-track-list" aria-label="More library tracks">
              {moreTracks.map((track) => (
                <li
                  key={`${track.playlistId}-${track.id}`}
                  className="music-track-row"
                >
                  <span className="music-track-num" aria-hidden="true">
                    <svg
                      viewBox="0 0 16 16"
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    >
                      <path d="M6 12.5V4l6-1.2v8.2" />
                      <circle cx="4.2" cy="12.5" r="1.8" />
                      <circle cx="10.2" cy="11" r="1.8" />
                    </svg>
                  </span>
                  <span className="music-track-info">
                    <span className="music-track-title">{track.title}</span>
                    <span className="music-track-artist">
                      {track.artist} · {track.playlistTitle}
                    </span>
                  </span>
                  <span className="music-track-duration">
                    {track.duration}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <p className="music-readonly-note">
          Saved for offline listening. This recovered device has no audio
          output, so playback controls are unavailable.
        </p>
      </div>
    </div>
  );
}
