import React from "react";
import { AppId, LevelConfig, ToolMode } from "@/data/levelsData";
import { MessagesApp } from "@/components/apps/MessagesApp";
import { NotesApp } from "@/components/apps/NotesApp";
import { PhotosApp } from "@/components/apps/PhotosApp";
import { CalendarApp } from "@/components/apps/CalendarApp";
import { MusicApp } from "@/components/apps/MusicApp";
import { MailApp } from "@/components/apps/MailApp";
import { MapsApp } from "@/components/apps/MapsApp";
import { VoiceMemosApp } from "@/components/apps/VoiceMemosApp";
import { FilesApp } from "@/components/apps/FilesApp";

export interface AppRenderContext {
  levelConfig: LevelConfig;
  toolMode: ToolMode;
  discoveredEvidence: string[];
  onRecordEvidence: (evidenceId: string) => void;
  onBackHome: () => void;
}

type AppRenderer = (context: AppRenderContext) => React.ReactNode;

export const APP_RENDERERS: Record<Exclude<AppId, "home">, AppRenderer> = {
  messages: ({ levelConfig, ...shared }) => (
    <MessagesApp threads={levelConfig.messages} {...shared} />
  ),
  notes: ({ levelConfig, ...shared }) => (
    <NotesApp notes={levelConfig.notes} {...shared} />
  ),
  photos: ({ levelConfig, ...shared }) => (
    <PhotosApp photos={levelConfig.photos} {...shared} />
  ),
  calendar: ({ levelConfig, ...shared }) => (
    <CalendarApp
      events={levelConfig.calendar}
      statusDate={levelConfig.statusDate}
      {...shared}
    />
  ),
  music: ({ levelConfig, onBackHome }) => (
    <MusicApp
      playlistTitle={levelConfig.music.title}
      playlistSubtitle={levelConfig.music.subtitle}
      playlistCover={levelConfig.music.cover}
      tracks={levelConfig.music.tracks}
      playlists={levelConfig.music.playlists}
      onBackHome={onBackHome}
    />
  ),
  mail: ({ levelConfig, ...shared }) =>
    levelConfig.mail ? <MailApp emails={levelConfig.mail} {...shared} /> : null,
  maps: ({ levelConfig, ...shared }) =>
    levelConfig.maps ? <MapsApp pins={levelConfig.maps} {...shared} /> : null,
  voicememos: ({ levelConfig, ...shared }) =>
    levelConfig.voicememos ? (
      <VoiceMemosApp memos={levelConfig.voicememos} {...shared} />
    ) : null,
  files: ({ levelConfig, ...shared }) =>
    levelConfig.files ? <FilesApp files={levelConfig.files} {...shared} /> : null,
};
