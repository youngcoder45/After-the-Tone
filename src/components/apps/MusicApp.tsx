import React, { useMemo, useState } from "react";
import { Playlist, PlaylistTrack } from "@/data/levelsData";
import { BackArrowIcon } from "@/components/Icons";

interface MusicAppProps {
  playlistTitle: string;
  playlistSubtitle: string;
  playlistCover?: string;
  tracks: PlaylistTrack[];
  playlists?: Playlist[];
  onBackHome: () => void;
}

function CoverImage({
  src,
  alt,
  size = 64,
  className = "",
}: {
  src?: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  if (!src) {
    return (
      <span
        className={`music-cover-fallback ${className}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 24 24"
          width={Math.round(size * 0.42)}
          height={Math.round(size * 0.42)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V6l10-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="16.5" cy="16" r="2.5" />
        </svg>
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      className={`music-cover-img ${className}`}
    />
  );
}

export function MusicApp({
  playlistTitle,
  playlistSubtitle,
  playlistCover,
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
        cover: playlistCover,
        tracks,
      },
      ...playlists,
    ],
    [playlistTitle, playlistSubtitle, playlistCover, tracks, playlists]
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
          playlistCover: item.cover,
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
            <h2 className="music-section-title">Your playlists</h2>
            <span className="music-section-count">{library.length} saved</span>
          </div>
          <div className="music-playlist-shelf">
            {library.map((item) => {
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
                  <CoverImage
                    src={item.cover}
                    alt={`${item.title} cover art`}
                    size={96}
                    className="music-shelf-cover"
                  />
                  <span className="music-playlist-name">{item.title}</span>
                  <span className="music-playlist-meta">
                    Playlist · {item.tracks.length} songs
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
            <CoverImage
              src={selected.cover}
              alt={`${selected.title} cover art`}
              size={132}
              className="music-hero-cover"
            />
          </div>
          <div className="music-hero-text">
            <span className="music-badge">Offline playlist</span>
            <h2 className="playlist-title">{selected.title}</h2>
            <p className="playlist-sub">{selected.subtitle}</p>
            <p className="music-hero-meta">
              {selected.tracks.length} tracks · Downloaded to this phone
            </p>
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
                  className="music-track-row music-track-row-library"
                >
                  <CoverImage
                    src={track.playlistCover}
                    alt=""
                    size={38}
                    className="music-track-thumb"
                  />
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

      </div>
    </div>
  );
}
